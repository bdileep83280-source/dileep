import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipForward, SkipBack, Volume2, ListMusic, Music } from 'lucide-react';
import { Track } from '../types';

const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'Neon Drift',
    artist: 'SynthWave AI',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=800',
    duration: 362
  },
  {
    id: '2',
    title: 'Cyber Pulse',
    artist: 'Lazer Soul',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b25272a7?auto=format&fit=crop&q=80&w=800',
    duration: 420
  },
  {
    id: '3',
    title: 'Digital Horizon',
    artist: 'Orbit AI',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1557264337-e4a03e7d3b50?auto=format&fit=crop&q=80&w=800',
    duration: 315
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
  };

  return (
    <div className="w-full flex flex-col gap-5 p-5 bg-cyber-panel rounded-xl border border-neon-cyan/10">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleNext}
      />

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-neon-cyan/10 rounded flex items-center justify-center">
            <Music className="w-3 h-3 text-neon-cyan" />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-cyan-800">Neural Stream</span>
        </div>
        <ListMusic className="w-4 h-4 text-cyan-900 cursor-pointer hover:text-neon-cyan transition-colors" />
      </div>

      <div className="flex gap-4">
        <div className="w-20 h-20 rounded bg-cyber-surface border border-neon-cyan/20 overflow-hidden flex-shrink-0 group relative">
          <motion.img
            key={currentTrack.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            src={currentTrack.coverUrl}
            alt={currentTrack.title}
            className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity"
          />
          {isPlaying && (
            <div className="absolute inset-0 flex items-center justify-center bg-neon-cyan/20">
              <div className="flex gap-0.5 items-end h-6">
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ height: [2, 12, 6, 18, 2] }}
                    transition={{ repeat: Infinity, duration: 0.6, delay: i * 0.2 }}
                    className="w-1 bg-white rounded-full"
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex-1 min-w-0 flex flex-col justify-center">
          <motion.h3 
            key={currentTrack.title}
            initial={{ x: -10, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="text-sm font-bold text-white uppercase truncate"
          >
            {currentTrack.title}
          </motion.h3>
          <p className="text-[10px] text-neon-cyan/60 font-bold uppercase tracking-tight">{currentTrack.artist}</p>
        </div>
      </div>

      <div className="space-y-2">
        <div className="h-1 w-full bg-cyber-surface rounded-full overflow-hidden">
          <motion.div
            animate={{ width: `${progress}%` }}
            className="h-full bg-neon-cyan shadow-[0_0_10px_#22d3ee] relative"
          />
        </div>
        
        <div className="flex justify-between text-[10px] text-cyan-900 font-bold">
          <span>{Math.floor((audioRef.current?.currentTime || 0) / 60)}:{(Math.floor(audioRef.current?.currentTime || 0) % 60).toString().padStart(2, '0')}</span>
          <span>{Math.floor(currentTrack.duration / 60)}:{(currentTrack.duration % 60).toString().padStart(2, '0')}</span>
        </div>
      </div>

      <div className="flex items-center justify-center gap-8 mt-1">
        <SkipBack 
          onClick={handlePrev}
          className="w-5 h-5 text-cyan-900 cursor-pointer hover:text-neon-cyan transition-colors" 
        />
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="w-12 h-12 rounded-full border border-neon-cyan flex items-center justify-center hover:bg-neon-cyan/10 transition-all text-neon-cyan active:scale-90"
        >
          {isPlaying ? (
            <Pause className="w-5 h-5 fill-current" />
          ) : (
            <Play className="w-5 h-5 fill-current ml-1" />
          )}
        </button>
        <SkipForward 
          onClick={handleNext}
          className="w-5 h-5 text-cyan-900 cursor-pointer hover:text-neon-cyan transition-colors" 
        />
      </div>
    </div>
  );
}
