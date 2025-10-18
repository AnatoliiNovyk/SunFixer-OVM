import React, { useRef, useEffect } from 'react';

interface AudioVisualizerProps {
  analyser: AnalyserNode | null;
  isPlaying: boolean;
}

const AudioVisualizer: React.FC<AudioVisualizerProps> = ({ analyser, isPlaying }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameId = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !analyser) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    // Match canvas resolution to its display size for crisp rendering
    const parent = canvas.parentElement;
    if (!parent) return;
    const { width, height } = parent.getBoundingClientRect();
    canvas.width = width;
    canvas.height = height;

    // --- Enhanced Analyser Settings ---
    analyser.fftSize = 512; // Increased detail for more bars
    analyser.smoothingTimeConstant = 0.8; // Built-in smoothing for graceful decay
    const bufferLength = analyser.frequencyBinCount; // Will be 256
    const dataArray = new Uint8Array(bufferLength);
    
    const draw = () => {
      // Create a continuous animation loop
      animationFrameId.current = requestAnimationFrame(draw);

      // Get frequency data for the current frame
      analyser.getByteFrequencyData(dataArray);

      // Clear the canvas for the next frame
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // --- Bass Pulse Effect (only when playing) ---
      if (isPlaying) {
        const bassFrequencies = dataArray.slice(0, 8); // Focus on deep bass
        const bassAvg = bassFrequencies.reduce((s, v) => s + v, 0) / bassFrequencies.length;
        // Use a power curve to make the pulse more pronounced on strong beats
        const bassPulseOpacity = Math.pow(bassAvg / 255, 3);

        if (bassPulseOpacity > 0.01) {
          const pulseGradient = ctx.createRadialGradient(
            canvas.width / 2, canvas.height, 0, // Start gradient at bottom-center
            canvas.width / 2, canvas.height, canvas.height
          );
          pulseGradient.addColorStop(0, `rgba(34, 211, 238, ${bassPulseOpacity * 0.3})`);
          pulseGradient.addColorStop(1, 'rgba(34, 211, 238, 0)');
          ctx.fillStyle = pulseGradient;
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
      }

      // --- Dynamic Bar Gradient ---
      const overallAvg = dataArray.reduce((s, v) => s + v, 0) / bufferLength;
      const brightness = Math.min(1, 0.6 + (overallAvg / 255) * 1.5);
      
      const gradient = ctx.createLinearGradient(0, canvas.height, 0, 0);
      gradient.addColorStop(0, `rgba(34, 211, 238, 0.2)`);
      gradient.addColorStop(0.6, `rgba(34, 211, 238, ${0.8 * brightness})`);
      gradient.addColorStop(1, `rgba(165, 243, 252, ${brightness})`); // light cyan
      ctx.fillStyle = gradient;

      // --- Mirrored Bar Drawing ---
      const barWidth = (canvas.width / 2) / bufferLength;
      
      for (let i = 0; i < bufferLength; i++) {
        // Use a power curve for more punchy, dynamic bar heights
        const barHeight = Math.pow(dataArray[i] / 255, 2.5) * canvas.height;
        
        // Calculate X positions for mirrored bars
        const xLeft = canvas.width / 2 - (i + 1) * barWidth;
        const xRight = canvas.width / 2 + i * barWidth;

        // Only draw bars that have a visible height to improve performance
        if (barHeight > 1) {
          ctx.fillRect(xLeft, canvas.height - barHeight, barWidth, barHeight);
          ctx.fillRect(xRight, canvas.height - barHeight, barWidth, barHeight);
        }
      }
    };

    draw();

    // Cleanup function to cancel animation frame when component unmounts
    return () => {
      if (animationFrameId.current !== null) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [analyser, isPlaying]);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none opacity-50" />;
};

export default AudioVisualizer;
