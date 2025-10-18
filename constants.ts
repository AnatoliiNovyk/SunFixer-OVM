
import type { Artist, Track, Release, SocialLink, Event, NewsArticle, Video, SoundCloudEmbed, Partner, FanSubmission, LabelInfo } from './types';
import { SoundcloudIcon, SpotifyIcon, InstagramIcon, FacebookIcon, YoutubeIcon } from './components/Icons';

export const ARTISTS: Artist[] = [
  {
    name: "SunFixer",
    bio: "Hailing from the darkest corners of the digital underground, SunFixer crafts complex, high-energy Neurofunk and Breakbeat. His sound is a relentless assault of intricate basslines, razor-sharp drums, and atmospheric soundscapes designed for the peak-time dancefloor.",
    imageUrl: "https://picsum.photos/seed/sunfixer/800/800"
  },
  {
    name: "OVM",
    bio: "OVM is a sonic architect exploring the deeper, more atmospheric realms of Dub, Dubstep, and Jungle. With a focus on heavyweight sub-bass, hypnotic rhythms, and immersive textures, OVM's productions are a journey into the heart of sound system culture.",
    imageUrl: "https://picsum.photos/seed/ovm/800/800"
  }
];

export const TRACKS: Track[] = [
  { id: 1, title: "Neutrino Pulse", artist: "SunFixer", duration: 272, coverArtUrl: "https://picsum.photos/seed/track1/100/100", downloadUrl: "/audio/neutrino-pulse.mp3", genre: "Neurofunk", releaseYear: 2023, bpm: 174, downloadCount: 12435 },
  { id: 2, title: "Subterranean Echo", artist: "OVM", duration: 315, coverArtUrl: "https://picsum.photos/seed/track2/100/100", downloadUrl: "/audio/subterranean-echo.mp3", genre: "Dub", releaseYear: 2022, bpm: 140, downloadCount: 8765 },
  { id: 3, title: "Chrome Panther", artist: "SunFixer", duration: 238, coverArtUrl: "https://picsum.photos/seed/track3/100/100", downloadUrl: "/audio/chrome-panther.mp3", genre: "Breakbeat", releaseYear: 2023, bpm: 135, downloadCount: 9987 },
  { id: 4, title: "Jungle Tek", artist: "SunFixer & OVM", duration: 361, coverArtUrl: "https://picsum.photos/seed/track4/100/100", downloadUrl: "/audio/jungle-tek.mp3", genre: "Jungle", releaseYear: 2024, bpm: 165, downloadCount: 25432, featured: true },
  { id: 5, title: "Gravity Well", artist: "OVM", duration: 284, coverArtUrl: "https://picsum.photos/seed/track5/100/100", downloadUrl: "/audio/gravity-well.mp3", genre: "Dubstep", releaseYear: 2021, bpm: 140, downloadCount: 7531 },
  { id: 6, title: "Jump Up Massive", artist: "SunFixer", duration: 250, coverArtUrl: "https://picsum.photos/seed/track6/100/100", downloadUrl: "/audio/jump-up-massive.mp3", genre: "Jump Up D&B", releaseYear: 2022, bpm: 175, downloadCount: 15321 },
  { id: 7, title: "Dubplate Special", artist: "OVM", duration: 330, coverArtUrl: "https://picsum.photos/seed/track7/100/100", downloadUrl: "/audio/dubplate-special.mp3", genre: "Dub", releaseYear: 2023, bpm: 138, downloadCount: 11890 },
];

export const RELEASES: Release[] = [
  { id: 1, title: "Cybernetic Dawn", year: 2023, type: 'EP', coverArtUrl: "https://picsum.photos/seed/release1/500/500", streamUrl: "#", description: "A four-track journey into dystopian futures and high-tech soundscapes.", tracklist: ["Exoframe", "Chrome Ritual", "Neon Grid", "Singularity"] },
  { id: 2, title: "Deep Frequencies", year: 2023, type: 'Album', coverArtUrl: "https://picsum.photos/seed/release2/500/500", streamUrl: "#", description: "An 8-track exploration of sub-bass and atmospheric dub.", tracklist: ["Resonance", "Echo Chamber", "Depth Charge", "Seismic", "Void", "Abyss", "Pressure", "Substratum"] },
  { id: 3, title: "Gridrunner", year: 2022, type: 'Single', coverArtUrl: "https://picsum.photos/seed/release3/500/500", streamUrl: "#", description: "High-octane neurofunk anthem built for the dancefloor.", tracklist: ["Gridrunner"] },
  { id: 4, title: "System Shock", year: 2024, type: 'EP', coverArtUrl: "https://picsum.photos/seed/release4/500/500", streamUrl: "#", description: "A collaborative EP blending aggressive breaks with intricate bass design.", tracklist: ["System Shock", "Firewall", "Glitch", "Root Access"] },
  { id: 5, title: "Bass Weight", year: 2021, type: 'Album', coverArtUrl: "https://picsum.photos/seed/release5/500/500", streamUrl: "#", description: "The debut album focusing on foundational dub and jungle rhythms.", tracklist: ["Foundation", "Heavyweight", "Sound System", "Vibration", "Roots", "Culture", "Lion's Roar", "Zion"] },
  { id: 6, title: "Rinse Out", year: 2024, type: 'Single', coverArtUrl: "https://picsum.photos/seed/release6/500/500", streamUrl: "#", description: "A relentless jump-up track with a heavyweight bassline.", tracklist: ["Rinse Out"] },
];

export const CORE64_LABEL_INFO: LabelInfo = {
  name: "CORE64 Records",
  tagline: "High-Fidelity Sonic Warfare.",
  description: "CORE64 Records is the official imprint of SunFixer & OVM, founded as a platform for artists who defy convention and push the boundaries of electronic music. We are dedicated to releasing forward-thinking Neurofunk, Breakbeat, and experimental bass music with an unwavering commitment to quality and innovation.",
  philosophy: [
    "Uncompromising Sound Design",
    "Artist-Centric Approach",
    "Future-Proof Sonics",
    "Community & Collaboration"
  ],
  websiteUrl: "#" // Placeholder URL
};

export const SOCIAL_LINKS: SocialLink[] = [
    { name: 'SoundCloud', url: 'https://soundcloud.com/sunfixerovm', icon: SoundcloudIcon },
    { name: 'Spotify', url: 'https://open.spotify.com/artist/3yZvD5ty4PyiA2p8YkPMgM', icon: SpotifyIcon },
    { name: 'Instagram', url: 'https://instagram.com/sunfixerovm', icon: InstagramIcon },
    { name: 'Facebook', url: 'https://facebook.com/sunfixerovm', icon: FacebookIcon },
    { name: 'YouTube', url: 'https://youtube.com/c/sunfixerovm', icon: YoutubeIcon },
];

export const EVENTS: Event[] = [
  { id: 1, date: "AUG 24, 2024", title: "Neuroshock Festival", location: "Prague, Czech Republic", description: "Headlining the main stage with a 2-hour neurofunk and techstep set." },
  { id: 2, date: "SEP 12, 2024", title: "Bass Odyssey", location: "London, UK", description: "Exclusive B2B set from SunFixer & OVM at Fabric." },
  { id: 3, date: "OCT 05, 2024", title: "Digital Mayhem", location: "Online Livestream", description: "A special 3-hour livestream event showcasing new, unreleased material." },
];

export const NEWS_ARTICLES: NewsArticle[] = [
  { id: 1, date: "JUL 30, 2024", title: "New EP 'System Shock' Out Now!", snippet: "Our latest EP 'System Shock' has officially dropped on all major platforms. Featuring four tracks of pure sonic devastation...", url: "#" },
  { id: 2, date: "JUL 15, 2024", title: "Studio Interview with Bass Magazine", snippet: "We sat down with Bass Magazine to discuss our production techniques, creative process, and what's next for us...", url: "#" },
  { id: 3, date: "JUN 28, 2024", title: "Collaboration with 'Gridrunner' Announced", snippet: "Excited to announce an upcoming collaboration track with the legendary producer Gridrunner. Coming this fall...", url: "#" },
];

export const VIDEOS: Video[] = [
  { 
    id: "c1l95n6f-uc",
    title: "Official Video: Diplodocus", 
    description: "The classic neurofunk anthem with its iconic animated video." 
  },
  { 
    id: "rPh_b44_g6E",
    title: "Live Performance: Watercolour", 
    description: "Experience the energy of a live Pendulum show." 
  },
  { 
    id: "qV0LHCHf-pE",
    title: "Studio Mix: Arrakis", 
    description: "A deep dive into the dark and atmospheric sounds of Black Sun Empire." 
  },
  {
    id: "3JZ_D3ELwOQ",
    title: "Visualizer: Aztec",
    description: "Mesmerizing visuals accompanying a technical drum & bass masterpiece by Spor."
  }
];

export const SOUNDCLOUD_EMBEDS: SoundCloudEmbed[] = [
  {
    id: 1,
    title: 'Neurofunk Mix 2024',
    embedUrl: 'https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/1190203216&color=%2300aabb&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true&visual=true'
  },
  {
    id: 2,
    title: 'Deep Dubstep Session',
    embedUrl: 'https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/1792817850&color=%2300aabb&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true&visual=true'
  }
];

export const PARTNERS: Partner[] = [
  { id: 1, name: "Voltage Vixen", logoUrl: 'data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20100%20100%22%20fill%3D%22none%22%20stroke%3D%22currentColor%22%20stroke-width%3D%226%22%3E%3Cpath%20d%3D%22M40%2010%20L60%2010%20L50%2040%20L70%2040%20L30%2090%20L45%2055%20L30%2055%20L40%2010%20Z%22%2F%3E%3C%2Fsvg%3E', websiteUrl: "#", color: "#E040FB" },
  { id: 2, name: "Spectrum Audio", logoUrl: 'data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20100%20100%22%20fill%3D%22currentColor%22%3E%3Crect%20x%3D%2220%22%20y%3D%2260%22%20width%3D%2210%22%20height%3D%2230%22%20rx%3D%224%22%20%2F%3E%3Crect%20x%3D%2245%22%20y%3D%2230%22%20width%3D%2210%22%20height%3D%2260%22%20rx%3D%224%22%20%2F%3E%3Crect%20x%3D%2270%22%20y%3D%2245%22%20width%3D%2210%22%20height%3D%2245%22%20rx%3D%224%22%20%2F%3E%3C%2Fsvg%3E', websiteUrl: "#", color: "#00E5FF" },
  { id: 3, name: "Aether Digital", logoUrl: 'data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20100%20100%22%20fill%3D%22none%22%20stroke%3D%22currentColor%22%20stroke-width%3D%224%22%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2240%22%20%2F%3E%3Cpath%20d%3D%22M50%2010%20V%2090%22%20%2F%3E%3Cpath%20d%3D%22M10%2050%20H%2090%22%20%2F%3E%3Cpath%20d%3D%22M22%2022%20L%2078%2078%22%20%2F%3E%3Cpath%20d%3D%22M22%2078%20L%2078%2022%22%20%2F%3E%3C%2Fsvg%3E', websiteUrl: "#", color: "#FF9100" },
  { id: 4, name: "Sub-Bass Crew", logoUrl: 'data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20100%20100%22%20fill%3D%22none%22%20stroke%3D%22currentColor%22%20stroke-width%3D%228%22%3E%3Cpath%20d%3D%22M15%2025%20L50%2085%20L85%2025%20Z%22%20%2F%3E%3C%2Fsvg%3E', websiteUrl: "#", color: "#D500F9" },
  { id: 5, name: "Glitch FM", logoUrl: 'data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20100%20100%22%20fill%3D%22currentColor%22%20stroke%3D%22currentColor%22%20stroke-width%3D%224%22%3E%3Cpath%20d%3D%22M20%2020%20H%2050%20V%2050%20H%2020%20Z%22%20%2F%3E%3Cpath%20d%3D%22M55%2025%20H%2080%20V%2045%20H%2055%20Z%22%20%2F%3E%3Cpath%20d%3D%22M25%2055%20H%2045%20V%2075%20H%2025%20Z%22%20%2F%3E%3Cpath%20d%3D%22M52%2052%20H%2078%20V%2078%20H%2052%20Z%22%20%2F%3E%3C%2Fsvg%3E', websiteUrl: "#", color: "#76FF03" },
  { id: 6, name: "NeuroNet Recordings", logoUrl: 'data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20100%20100%22%20fill%3D%22none%22%20stroke%3D%22currentColor%22%20stroke-width%3D%223%22%3E%3Ccircle%20cx%3D%2220%22%20cy%3D%2250%22%20r%3D%228%22%20%2F%3E%3Ccircle%20cx%3D%2280%22%20cy%3D%2250%22%20r%3D%228%22%20%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2220%22%20r%3D%228%22%20%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2280%22%20r%3D%228%22%20%2F%3E%3Cpath%20d%3D%22M28%2050%20H%2072%22%20%2F%3E%3Cpath%20d%3D%22M50%2028%20V%2072%22%20%2F%3E%3Cpath%20d%3D%22M25%2045%20L%2045%2025%22%20%2F%3E%3Cpath%20d%3D%22M55%2025%20L%2075%2045%22%20%2F%3E%3Cpath%20d%3D%22M25%2055%20L%2045%2075%22%20%2F%3E%3Cpath%20d%3D%22M55%2075%20L%2075%2055%22%20%2F%3E%3C%2Fsvg%3E', websiteUrl: "#", color: "#FF1744" },
  { id: 7, name: "Bass Heavy Audio", logoUrl: 'data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20100%20100%22%20fill%3D%22none%22%20stroke%3D%22currentColor%22%20stroke-width%3D%225%22%3E%3Cpath%20d%3D%22M20%2040%20C%2040%2020%2C%2060%2020%2C%2080%2040%22%20%2F%3E%3Cpath%20d%3D%22M20%2050%20C%2040%2030%2C%2060%2030%2C%2080%2050%22%20%2F%3E%3Cpath%20d%3D%22M20%2060%20C%2040%2040%2C%2060%2040%2C%2080%2060%22%20%2F%3E%3C%2Fsvg%3E', websiteUrl: "#", color: "#FFFF00" },
];

export const FAN_SUBMISSIONS: FanSubmission[] = [
    { id: 1, username: "@neuro_head_92", caption: "My tribute art for 'Neutrino Pulse'. Keep the heavy hitters coming!", imageUrl: "https://picsum.photos/seed/fanart1/500/500" },
    { id: 2, username: "@dub_warrior", caption: "Caught this shot at the Bass Odyssey show in London. Massive vibes!", imageUrl: "https://picsum.photos/seed/fanart2/500/500" },
    { id: 3, username: "@glitch_witch", caption: "Digital painting inspired by OVM's soundscapes.", imageUrl: "https://picsum.photos/seed/fanart3/500/500" },
    { id: 4, username: "@tek_junkie", caption: "My custom SF/OVM deck skin. Ready for the next gig.", imageUrl: "https://picsum.photos/seed/fanart4/500/500" },
    { id: 5, username: "@bassface_designs", caption: "Logo mashup I designed during the livestream.", imageUrl: "https://picsum.photos/seed/fanart5/500/500" },
    { id: 6, username: "@rhythm_reaver", caption: "The energy was unreal!", imageUrl: "https://picsum.photos/seed/fanart6/500/500" },
    { id: 7, username: "@sonic_sculptor", caption: "3D render inspired by the 'System Shock' EP cover.", imageUrl: "https://picsum.photos/seed/fanart7/500/500" },
    { id: 8, username: "@breakbeat_baron", caption: "Awesome night, can't wait for the next one.", imageUrl: "https://picsum.photos/seed/fanart8/500/500" },
];
