import { motion } from 'motion/react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Github, Twitter, Info } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-cyber-black flex items-center justify-center p-4">
      <div className="w-[1024px] h-[768px] industrial-border bg-cyber-black flex flex-col overflow-hidden font-mono relative">
        {/* Top Header / App Bar */}
        <header className="h-16 border-b border-neon-cyan/20 flex items-center justify-between px-8 bg-cyber-surface">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-neon-cyan rounded-lg shadow-[0_0_15px_rgba(34,211,238,0.5)] flex items-center justify-center">
              <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"></path>
              </svg>
            </div>
            <h1 className="text-2xl font-black tracking-tighter italic text-neon-cyan">
              SYNTH-SNAKE <span className="text-xs align-top font-normal bg-neon-cyan/20 px-1 rounded ml-1">V1.0</span>
            </h1>
          </div>
          
          <div className="flex gap-8 text-sm">
            <div className="flex flex-col items-end">
              <span className="text-[10px] text-cyan-800 uppercase tracking-widest leading-tight">Session Ready</span>
              <span className="text-xl font-bold text-neon-green drop-shadow-[0_0_8px_#34d399]">ONLINE</span>
            </div>
          </div>
        </header>

        {/* Main Workspace */}
        <main className="flex-1 flex overflow-hidden p-6 gap-6 relative">
          {/* Game Window (Main Focus) */}
          <section className="flex-1 bg-cyber-surface rounded-2xl border-4 border-neon-cyan/20 relative shadow-[inset_0_0_50px_rgba(0,0,0,1)] flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 grid-bg opacity-10" />
            <SnakeGame />
          </section>

          {/* Right Sidebar (Music & Info) */}
          <aside className="w-80 flex flex-col gap-6 overflow-y-auto pr-2">
            <MusicPlayer />
            
            <div className="bg-cyber-panel rounded-xl border border-neon-cyan/10 p-5">
              <h4 className="text-[10px] font-bold uppercase tracking-widest text-neon-cyan mb-3">System Log</h4>
              <ul className="space-y-2 text-[10px] text-cyan-900 uppercase">
                <li>• Neural link established</li>
                <li>• Visualizer calibrated</li>
                <li>• Grid latency: 2ms</li>
              </ul>
            </div>
          </aside>
        </main>

        {/* Status Footer */}
        <footer className="h-12 bg-cyber-surface border-t border-neon-cyan/20 flex items-center px-8 justify-between text-[10px] uppercase tracking-widest text-cyan-900">
          <div className="flex gap-6">
            <span className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-neon-green rounded-full animate-pulse shadow-[0_0_8px_#4ade80]" />
              Active System
            </span>
            <span>Latency: 24ms</span>
          </div>
          <div className="flex gap-4">
            <span>Ver: 1.0.4-LTS</span>
            <Github className="w-3 h-3 hover:text-neon-cyan cursor-pointer transition-colors" />
          </div>
        </footer>
      </div>
    </div>
  );
}
