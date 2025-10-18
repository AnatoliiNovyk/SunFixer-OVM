

import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { TRACKS } from '../constants';
import {
  PlayIcon,
  PauseIcon,
  NextIcon,
  PreviousIcon,
  VolumeHighIcon,
  VolumeMediumIcon,
  VolumeLowIcon,
  VolumeMuteIcon,
  DownloadIcon,
  SoundWaveIcon,
  LoaderIcon,
  StarSolidIcon,
  SearchIcon,
} from './Icons';
import AudioVisualizer from './AudioVisualizer';
import type { Track } from '../types';

// Helper to safely get values from localStorage
const getInitialState = <T,>(key: string, defaultValue: T, parser: (val: string) => T): T => {
  try {
    const storedValue = localStorage.getItem(key);
    if (storedValue === null) return defaultValue;
    return parser(storedValue);
  } catch (error) {
    console.warn(`Error reading localStorage key "${key}":`, error);
    return defaultValue;
  }
};

type SortOption = 'latest' | 'popular' | 'az';

const sortTracks = (tracks: Track[], option: SortOption): Track[] => {
  const sorted = [...tracks];
  switch (option) {
    case 'popular':
      return sorted.sort((a, b) => b.downloadCount - a.downloadCount);
    case 'az':
      return sorted.sort((a, b) => a.title.localeCompare(b.title));
    case 'latest':
    default:
      // Sort by year, then by ID for consistent ordering within the same year
      return sorted.sort((a, b) => {
          if (b.releaseYear !== a.releaseYear) {
              return b.releaseYear - a.releaseYear;
          }
          return a.id - b.id;
      });
  }
};


interface MusicPlayerProps {
  onTrackChange: (track: Track) => void;
}

const MusicPlayer: React.FC<MusicPlayerProps> = ({ onTrackChange }) => {
  const [sortOption, setSortOption] = useState<SortOption>('latest');
  const [tracksData, setTracksData] = useState<Track[]>(() => sortTracks(TRACKS, 'latest'));
  const [searchQuery, setSearchQuery] = useState('');
  
  const [currentTrackIndex, setCurrentTrackIndex] = useState<number>(() => {
    const initialTracks = sortTracks(TRACKS, 'latest');
    // Try to get saved track ID from localStorage
    const savedTrackId = getInitialState('playerTrackId', null, (val) => val ? parseInt(val, 10) : null);
    if (savedTrackId !== null) {
      const savedIndex = initialTracks.findIndex(track => track.id === savedTrackId);
      if (savedIndex !== -1) {
        return savedIndex;
      }
    }
    // Fallback to 0 if no saved ID or track not found
    return 0;
  });
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [volume, setVolume] = useState<number>(() =>
    getInitialState('playerVolume', 0.75, parseFloat)
  );
  const [volumeBeforeMute, setVolumeBeforeMute] = useState<number>(volume);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [previewingTrack, setPreviewingTrack] = useState<Track | null>(null);

  const audioRef = useRef<HTMLAudioElement>(null);
  const previewAudioRef = useRef<HTMLAudioElement>(null);
  const previewTimeoutRef = useRef<number | null>(null);
  const progressBarRef = useRef<HTMLInputElement>(null);
  const isInitialLoad = useRef(true);
  const activePlaylistItemRef = useRef<HTMLLIElement>(null);


  // Refs for Web Audio API
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const sourceRef = useRef<MediaElementAudioSourceNode | null>(null);

  const currentTrack = tracksData[currentTrackIndex];

  // Memoize the filtered track list based on search query
  const filteredTracks = useMemo(() => {
    if (!searchQuery.trim()) {
      return tracksData;
    }
    const lowercasedQuery = searchQuery.toLowerCase().trim();
    return tracksData.filter(
      (track) =>
        track.title.toLowerCase().includes(lowercasedQuery) ||
        track.artist.toLowerCase().includes(lowercasedQuery)
    );
  }, [searchQuery, tracksData]);

  // Effect to report track changes up to the App component
  useEffect(() => {
    if (currentTrack) {
        onTrackChange(currentTrack);
    }
  }, [currentTrack, onTrackChange]);

  // Initialize Web Audio API context and nodes
  const initAudioContext = () => {
    if (audioContextRef.current || !audioRef.current) return;
    try {
        const context = new (window.AudioContext || (window as any).webkitAudioContext)();
        const analyser = context.createAnalyser();
        const source = context.createMediaElementSource(audioRef.current);
        
        source.connect(analyser);
        analyser.connect(context.destination);
        
        audioContextRef.current = context;
        analyserRef.current = analyser;
        sourceRef.current = source;
    } catch (error) {
        console.error("Failed to initialize Web Audio API", error);
    }
  };
  
  // Effect to handle the actual play/pause logic
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying && !isLoading) {
      audioContextRef.current?.resume();
      audio.play().catch(error => {
        console.error("Audio play failed:", error);
        setIsPlaying(false);
      });
    } else {
      audio.pause();
    }
  }, [isPlaying, isLoading, currentTrackIndex]);

  // Effect to save essential state to localStorage
  useEffect(() => {
    try {
      if (currentTrack) {
        localStorage.setItem('playerTrackId', currentTrack.id.toString());
      }
      localStorage.setItem('playerVolume', volume.toString());
    } catch (error) {
      console.warn('Failed to save player state to localStorage:', error);
    }
  }, [currentTrack, volume]);

  // Effect to save the current playback time when pausing or closing the page
  useEffect(() => {
    const saveCurrentTime = () => {
      if (audioRef.current) {
        try {
          localStorage.setItem('playerCurrentTime', audioRef.current.currentTime.toString());
        } catch (error) {
          console.warn('Failed to save player currentTime to localStorage:', error);
        }
      }
    };
    if (!isPlaying) {
      saveCurrentTime();
    }
    window.addEventListener('beforeunload', saveCurrentTime);
    return () => {
      window.removeEventListener('beforeunload', saveCurrentTime);
      saveCurrentTime(); // Save one last time on component unmount
    };
  }, [isPlaying]);

  const stopPreview = useCallback(() => {
    if (previewTimeoutRef.current) {
      clearTimeout(previewTimeoutRef.current);
      previewTimeoutRef.current = null;
    }
    if (previewAudioRef.current) {
      previewAudioRef.current.pause();
      // The onPause handler will reset currentTime
    }
    setPreviewingTrack(null);
  }, []);

  // Effect to apply volume to the audio element and manage volume before mute
  useEffect(() => {
    if (volume > 0) {
      setVolumeBeforeMute(volume);
    }
    const mainAudio = audioRef.current;
    if (mainAudio) {
      // If a preview is active and the main track is playing, apply ducked volume.
      // Otherwise, apply the slider volume.
      if (previewingTrack && isPlaying) {
          mainAudio.volume = volume * 0.2;
      } else {
          mainAudio.volume = volume;
      }
    }
    const previewAudio = previewAudioRef.current;
    if (previewAudio) {
        previewAudio.volume = volume;
    }
  }, [volume, previewingTrack, isPlaying]);

  // Effect to scroll the currently playing track into view
  useEffect(() => {
    activePlaylistItemRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
    });
  }, [currentTrackIndex, filteredTracks]); // Also trigger on filter change

  // Effect to handle re-sorting when sortOption changes
  useEffect(() => {
    const currentTrackId = tracksData[currentTrackIndex]?.id;
    const newSortedTracks = sortTracks(TRACKS, sortOption);
    setTracksData(newSortedTracks);

    if (currentTrackId !== undefined) {
      const newIndex = newSortedTracks.findIndex(t => t.id === currentTrackId);
      if (newIndex !== -1) {
        setCurrentTrackIndex(newIndex);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sortOption]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
      if (progressBarRef.current) {
        progressBarRef.current.value = String(audioRef.current.currentTime);
      }
    }
  };
  
  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      const audio = audioRef.current;
      setDuration(audio.duration);
      if (progressBarRef.current) {
        progressBarRef.current.max = String(audio.duration);
      }
      if (isInitialLoad.current) {
        const savedTime = getInitialState('playerCurrentTime', 0, parseFloat);
        if (savedTime > 0 && savedTime < audio.duration) {
          audio.currentTime = savedTime;
          setCurrentTime(savedTime);
        }
        isInitialLoad.current = false;
      }
    }
  };

  const handleCanPlayThrough = () => {
    setIsLoading(false);
  };

  const handleTrackEnd = () => {
    playNext();
  };

  const togglePlayPause = () => {
    stopPreview();
    if (!audioContextRef.current) {
        initAudioContext();
    }
    setIsPlaying(!isPlaying);
  };

  const playNext = () => {
    stopPreview();
    setIsLoading(true);
    const nextIndex = (currentTrackIndex + 1) % tracksData.length;
    setCurrentTrackIndex(nextIndex);
    setIsPlaying(true);
  };

  const playPrevious = () => {
    stopPreview();
    setIsLoading(true);
    const prevIndex = (currentTrackIndex - 1 + tracksData.length) % tracksData.length;
    setCurrentTrackIndex(prevIndex);
    setIsPlaying(true);
  };
  
  const selectTrack = (index: number) => {
    stopPreview();
    if (index === currentTrackIndex) return;
    setIsLoading(true);
    if (!audioContextRef.current) {
      initAudioContext();
    }
    setCurrentTrackIndex(index);
    setIsPlaying(true);
  }

  const handleProgressChange = () => {
    if (audioRef.current && progressBarRef.current) {
      audioRef.current.currentTime = Number(progressBarRef.current.value);
    }
  };
  
  const toggleMute = () => {
    if (volume > 0) {
      setVolume(0);
    } else {
      setVolume(volumeBeforeMute > 0 ? volumeBeforeMute : 0.5);
    }
  };

  const handleDownload = (trackId: number, e: React.MouseEvent<HTMLAnchorElement>) => {
    e.stopPropagation();

    setTracksData(prevTracks => 
        prevTracks.map(track => 
            track.id === trackId 
                ? { ...track, downloadCount: track.downloadCount + 1 } 
                : track
        )
    );
  };

  const startPreview = (track: Track) => {
    if (previewingTrack?.id === track.id) {
        stopPreview();
        return;
    }
    // Stop any current preview first
    if (previewTimeoutRef.current) clearTimeout(previewTimeoutRef.current);
    if (previewAudioRef.current) previewAudioRef.current.pause();

    setPreviewingTrack(track);

    if (previewAudioRef.current) {
      previewAudioRef.current.src = track.downloadUrl;
      previewAudioRef.current.play().catch(e => {
        console.error("Preview playback failed", e);
        setPreviewingTrack(null); // Reset on error
      });
      previewTimeoutRef.current = window.setTimeout(() => {
        stopPreview();
      }, 15000); // 15-second preview
    }
  };

  const formatTime = (timeInSeconds: number) => {
    if (isNaN(timeInSeconds) || timeInSeconds === 0) return '0:00';
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = Math.floor(timeInSeconds % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };
  
  const VolumeIcon = () => {
    if (volume === 0) return <VolumeMuteIcon className="w-5 h-5" />;
    if (volume < 0.33) return <VolumeLowIcon className="w-5 h-5" />;
    if (volume < 0.66) return <VolumeMediumIcon className="w-5 h-5" />;
    return <VolumeHighIcon className="w-5 h-5" />;
  };

  if (!currentTrack) {
    return (
      <section id="music" className="py-20 md:py-32 bg-black/20 flex items-center justify-center">
        <LoaderIcon className="w-12 h-12 text-cyan-400 animate-spin" title="Loading music player..." />
      </section>
    );
  }

  return (
    <section id="music" className="py-20 md:py-32 bg-black/20">
      <audio
        ref={audioRef}
        src={currentTrack.downloadUrl}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onCanPlayThrough={handleCanPlayThrough}
        onEnded={handleTrackEnd}
        preload="metadata"
        crossOrigin="anonymous"
      />
      <audio
        ref={previewAudioRef}
        preload="metadata"
        onPause={() => {
            if (previewAudioRef.current) {
                previewAudioRef.current.currentTime = 0;
            }
        }}
      />
      <div className="container mx-auto px-6">
        <h2 data-reveal="fade" data-parallax data-parallax-speed="0.15" className="text-4xl font-bold text-center mb-16 font-orbitron uppercase text-white">
          Sonic <span className="text-cyan-400">Archive</span>
        </h2>
        <div data-reveal="scale" className="max-w-6xl mx-auto bg-gray-800/50 backdrop-blur-sm border border-cyan-500/10 shadow-2xl shadow-cyan-900/20 rounded-lg p-6 md:p-8 flex flex-col lg:flex-row gap-8">

          {/* Player UI */}
          <div className="lg:w-1/3 flex-shrink-0 flex flex-col items-center text-center">
             <div className="relative w-full max-w-[300px] aspect-square rounded-full overflow-hidden">
                <img 
                    src={currentTrack.coverArtUrl.replace('/100/100', '/500/500')} 
                    alt={currentTrack.title} 
                    className={`w-full h-full object-cover shadow-lg shadow-black/50 border-2 border-cyan-500/20 spinning-cover ${isPlaying && !isLoading ? 'is-playing' : ''}`}
                />
                <AudioVisualizer analyser={analyserRef.current} isPlaying={isPlaying && !isLoading} />
                <div 
                  className={`absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center transition-opacity duration-300 ease-in-out ${isLoading ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                  aria-hidden={!isLoading}
                >
                  <LoaderIcon 
                    className="w-12 h-12 text-cyan-400 animate-spin" 
                    title="Loading track" 
                  />
                </div>
            </div>

            <div className="mt-6">
                {currentTrack.featured && (
                    <div className="mb-2">
                        <span className="text-xs font-bold uppercase tracking-widest bg-cyan-500/10 text-cyan-400 py-1 px-3 rounded-full border border-cyan-500/30">
                            Featured Track
                        </span>
                    </div>
                )}
                <h3 className="text-2xl font-bold font-orbitron text-white">{currentTrack.title}</h3>
            </div>
            <p className="text-cyan-400 text-lg">{currentTrack.artist}</p>
            <div className="flex items-center justify-center gap-x-3 gap-y-1 text-gray-400 text-sm mt-2 uppercase tracking-wider flex-wrap">
              <span>{currentTrack.genre}</span>
              <span className="text-cyan-500/50 hidden sm:inline">&bull;</span>
              <span>{currentTrack.bpm} BPM</span>
              <span className="text-cyan-500/50 hidden sm:inline">&bull;</span>
              <span className="flex items-center gap-1.5" title={`${currentTrack.downloadCount.toLocaleString()} downloads`}>
                <DownloadIcon className="w-4 h-4" />
                {currentTrack.downloadCount.toLocaleString()}
              </span>
            </div>
            
            {/* Progress Bar */}
            <div className="w-full mt-4 player-slider-container">
              <input
                type="range"
                ref={progressBarRef}
                defaultValue="0"
                onChange={handleProgressChange}
                aria-label="Track progress"
                className="w-full player-range focus:outline-none focus:ring-2 focus:ring-cyan-400"
                style={{
                  background: `linear-gradient(to right, #22d3ee 0%, #22d3ee ${duration > 0 ? (currentTime / duration) * 100 : 0}%, #4b5563 ${duration > 0 ? (currentTime / duration) * 100 : 0}%, #4b5563 100%)`
                }}
              />
              <div className="flex justify-between text-xs text-gray-300 mt-1">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-6 mt-4">
              <button onClick={playPrevious} disabled={isLoading} className="text-gray-300 hover:text-cyan-400 transition-all duration-300 transform hover:scale-110 active:scale-100 rounded-full p-2 focus:outline-none focus:ring-2 focus:ring-cyan-400 disabled:opacity-50 disabled:cursor-not-allowed" aria-label="Previous track"><PreviousIcon className="w-8 h-8" /></button>
              <button
                onClick={togglePlayPause}
                disabled={isLoading}
                className="bg-cyan-500 text-gray-900 rounded-full w-16 h-16 flex items-center justify-center shadow-lg shadow-cyan-500/30 transition-all duration-300 transform hover:scale-105 active:scale-100 active:brightness-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-cyan-400 disabled:bg-cyan-800 disabled:shadow-none disabled:cursor-wait"
                aria-label={isLoading ? 'Loading track' : (isPlaying ? 'Pause track' : 'Play track')}
              >
                {isLoading ? (
                  <LoaderIcon className="w-8 h-8 animate-spin text-white" title="Loading" />
                ) : (
                  isPlaying ? <PauseIcon className="w-8 h-8" /> : <PlayIcon className="w-8 h-8 pl-1" />
                )}
              </button>
              <button onClick={playNext} disabled={isLoading} className="text-gray-300 hover:text-cyan-400 transition-all duration-300 transform hover:scale-110 active:scale-100 rounded-full p-2 focus:outline-none focus:ring-2 focus:ring-cyan-400 disabled:opacity-50 disabled:cursor-not-allowed" aria-label="Next track"><NextIcon className="w-8 h-8" /></button>
            </div>
            
             {/* Volume Control */}
            <div className="flex items-center gap-3 mt-6 w-full max-w-[200px] player-slider-container">
              <button
                onClick={toggleMute}
                className="text-gray-300 hover:text-cyan-400 p-1 rounded-full transition-all duration-300 transform hover:scale-110 active:scale-100 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                aria-label={volume > 0 ? 'Mute' : 'Unmute'}
              >
                <VolumeIcon />
              </button>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={volume}
                onChange={(e) => setVolume(parseFloat(e.target.value))}
                className="w-full player-range focus:outline-none focus:ring-2 focus:ring-cyan-400"
                style={{
                    background: `linear-gradient(to right, #22d3ee 0%, #22d3ee ${volume * 100}%, #4b5563 ${volume * 100}%, #4b5563 100%)`
                }}
                aria-label="Volume control"
              />
            </div>
          </div>

          {/* Playlist */}
          <div className="lg:w-2/3 lg:pl-8 border-t border-gray-700 lg:border-t-0 lg:border-l lg:border-gray-700/50">
            <div className="flex justify-between items-center mb-4">
                <h4 className="text-xl font-bold font-orbitron text-cyan-400">Playlist</h4>
                <div className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm">
                    <span className="text-gray-400 hidden sm:inline">Sort:</span>
                    <button
                        onClick={() => setSortOption('latest')}
                        aria-pressed={sortOption === 'latest'}
                        className={`px-2 sm:px-3 py-1 rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-cyan-500 ${sortOption === 'latest' ? 'bg-cyan-500 text-gray-900 font-bold' : 'bg-gray-700/50 hover:bg-gray-600 text-gray-300'}`}
                    >
                        Latest
                    </button>
                    <button
                        onClick={() => setSortOption('popular')}
                        aria-pressed={sortOption === 'popular'}
                        className={`px-2 sm:px-3 py-1 rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-cyan-500 ${sortOption === 'popular' ? 'bg-cyan-500 text-gray-900 font-bold' : 'bg-gray-700/50 hover:bg-gray-600 text-gray-300'}`}
                    >
                        Popular
                    </button>
                    <button
                        onClick={() => setSortOption('az')}
                        aria-pressed={sortOption === 'az'}
                        className={`px-2 sm:px-3 py-1 rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-cyan-500 ${sortOption === 'az' ? 'bg-cyan-500 text-gray-900 font-bold' : 'bg-gray-700/50 hover:bg-gray-600 text-gray-300'}`}
                    >
                        A-Z
                    </button>
                </div>
            </div>
            <div className="relative mb-4">
              <label htmlFor="track-search" className="sr-only">Search tracks by title or artist</label>
              <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
              <input
                id="track-search"
                type="search"
                placeholder="Filter tracks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-gray-900/70 border border-gray-700 rounded-md py-2 pl-10 pr-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-colors"
              />
            </div>
            <div className="max-h-[55vh] lg:max-h-[calc(100%-6.5rem)] overflow-y-auto pr-2 -mr-2">
              <ul>
                {filteredTracks.length > 0 ? (
                  filteredTracks.map((track) => {
                    const originalIndex = tracksData.findIndex(t => t.id === track.id);
                    if (originalIndex === -1) return null;

                    return (
                      <li 
                        key={track.id}
                        ref={currentTrackIndex === originalIndex ? activePlaylistItemRef : null}
                        onClick={() => selectTrack(originalIndex)}
                        role="button"
                        tabIndex={0}
                        aria-current={currentTrackIndex === originalIndex ? 'true' : 'false'}
                        onKeyPress={(e) => e.key === 'Enter' && selectTrack(originalIndex)}
                        className={`flex items-center justify-between p-3 rounded-md cursor-pointer transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 ${currentTrackIndex === originalIndex ? 'bg-cyan-500/10' : 'hover:bg-gray-700/50 hover:scale-[1.02]'}`}
                      >
                        <div className="flex items-center gap-4 overflow-hidden">
                          {currentTrackIndex === originalIndex && isPlaying ? (
                            <SoundWaveIcon isPlaying={!isLoading} className="w-10 h-10 text-cyan-400 flex-shrink-0" />
                          ) : (
                            <img src={track.coverArtUrl} alt={track.title} className="w-10 h-10 rounded-md object-cover flex-shrink-0" />
                          )}
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                                <p className={`font-semibold truncate ${currentTrackIndex === originalIndex ? 'text-cyan-300' : 'text-white'}`}>{track.title}</p>
                                {track.featured && <StarSolidIcon className="w-4 h-4 text-cyan-400 flex-shrink-0" title="Featured track" />}
                            </div>
                            <div className="flex items-baseline gap-2 text-sm text-gray-400">
                                <p className="truncate">{track.artist}</p>
                                <div className="flex items-center gap-1 text-xs flex-shrink-0" title={`${track.downloadCount.toLocaleString()} downloads`}>
                                    <DownloadIcon className="w-3 h-3" />
                                    <span>{track.downloadCount.toLocaleString()}</span>
                                </div>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              startPreview(track);
                            }}
                            className="text-gray-400 hover:text-cyan-400 transition-colors p-2 rounded-full focus:outline-none focus:ring-2 focus:ring-cyan-400"
                            aria-label={previewingTrack?.id === track.id ? `Stop previewing ${track.title}` : `Preview ${track.title}`}
                          >
                            {previewingTrack?.id === track.id ? (
                              <SoundWaveIcon isPlaying={true} className="w-5 h-5 text-cyan-400" />
                            ) : (
                              <PlayIcon className="w-5 h-5 fill-current" />
                            )}
                          </button>
                          <span className="text-sm text-gray-300 w-10 text-center">{formatTime(track.duration)}</span>
                          <a 
                            href={track.downloadUrl}
                            download
                            onClick={(e) => handleDownload(track.id, e)}
                            className="text-gray-400 hover:text-cyan-400 transition-colors p-2 rounded-full focus:outline-none focus:ring-2 focus:ring-cyan-400"
                            aria-label={`Download ${track.title}`}
                          >
                            <DownloadIcon className="w-5 h-5" />
                          </a>
                        </div>
                      </li>
                    )
                  })
                ) : (
                  <li className="p-4 text-center text-gray-400">
                    No tracks found matching "{searchQuery}".
                  </li>
                )}
              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default MusicPlayer;