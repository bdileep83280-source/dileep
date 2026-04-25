import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, RefreshCw, Play, Pause } from 'lucide-react';
import { Direction, Point } from '../types';

const GRID_SIZE = 20;
const INITIAL_SPEED = 150;
const SPEED_INCREMENT = 2;

export default function SnakeGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Direction>('RIGHT');
  const [nextDirection, setNextDirection] = useState<Direction>('RIGHT');
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    const saved = localStorage.getItem('snake-high-score');
    return saved ? parseInt(saved) : 0;
  });
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isOnSnake = currentSnake.some(
        (segment) => segment.x === newFood.x && segment.y === newFood.y
      );
      if (!isOnSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setFood({ x: 5, y: 5 });
    setDirection('RIGHT');
    setNextDirection('RIGHT');
    setScore(0);
    setIsGameOver(false);
    setIsPaused(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction !== 'DOWN') setNextDirection('UP'); break;
        case 'ArrowDown': if (direction !== 'UP') setNextDirection('DOWN'); break;
        case 'ArrowLeft': if (direction !== 'RIGHT') setNextDirection('LEFT'); break;
        case 'ArrowRight': if (direction !== 'LEFT') setNextDirection('RIGHT'); break;
        case ' ': setIsPaused(prev => !prev); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    if (isPaused || isGameOver) return;

    const moveSnake = () => {
      setSnake((prevSnake) => {
        const head = prevSnake[0];
        const newHead = { ...head };
        const currentDir = nextDirection;
        setDirection(currentDir);

        switch (currentDir) {
          case 'UP': newHead.y -= 1; break;
          case 'DOWN': newHead.y += 1; break;
          case 'LEFT': newHead.x -= 1; break;
          case 'RIGHT': newHead.x += 1; break;
        }

        // Check walls
        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          setIsGameOver(true);
          return prevSnake;
        }

        // Check self
        if (prevSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
          setIsGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Check food
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore((s) => s + 10);
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const speed = Math.max(50, INITIAL_SPEED - Math.floor(score / 50) * SPEED_INCREMENT);
    const interval = setInterval(moveSnake, speed);
    return () => clearInterval(interval);
  }, [isPaused, isGameOver, food, nextDirection, score, generateFood]);

  useEffect(() => {
    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem('snake-high-score', score.toString());
    }
  }, [score, highScore]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw food
    const cellSize = canvas.width / GRID_SIZE;
    ctx.shadowBlur = 20;
    ctx.shadowColor = '#ef4444';
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.arc(
      food.x * cellSize + cellSize / 2,
      food.y * cellSize + cellSize / 2,
      cellSize / 3,
      0,
      Math.PI * 2
    );
    ctx.fill();

    // Draw snake
    ctx.shadowColor = '#4ade80';
    ctx.shadowBlur = 15;
    snake.forEach((segment, index) => {
      const x = segment.x * cellSize;
      const y = segment.y * cellSize;
      const size = cellSize - 2;
      
      ctx.fillStyle = index === 0 ? '#ffffff' : '#4ade80'; // Head is white-neon
      ctx.globalAlpha = 1 - (index / (snake.length + 5)) * 0.7;
      
      // Snake body rounded rects or shadow boxes
      ctx.fillRect(x + 1, y + 1, size, size);
    });
    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;
  }, [snake, food]);

  return (
    <div className="relative flex flex-col items-center gap-6 p-4">
      <div className="flex justify-between w-full items-center mb-2 px-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-neon-cyan/10 rounded-lg">
            <Trophy className="w-5 h-5 text-neon-cyan" />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-widest text-cyan-800 font-bold">Best Record</p>
            <p className="text-xl font-bold text-white leading-none">{highScore}</p>
          </div>
        </div>
        
        <div className="text-center">
          <p className="text-[10px] uppercase tracking-widest text-cyan-800 font-bold">Session Bits</p>
          <p className="text-4xl font-bold text-neon-green leading-none glow-green italic">{score.toString().padStart(6, '0')}</p>
        </div>

        <button 
          onClick={resetGame}
          className="p-3 bg-cyber-panel rounded-xl hover:bg-cyber-surface transition-colors border border-neon-cyan/20 text-neon-cyan"
        >
          <RefreshCw className="w-5 h-5" />
        </button>
      </div>

      <div className="relative group p-1 bg-cyber-border rounded-lg shadow-[0_0_30px_rgba(34,211,238,0.1)]">
        <canvas
          ref={canvasRef}
          width={440}
          height={440}
          className="rounded bg-black/40"
        />
        
        <AnimatePresence>
          {(isPaused || isGameOver) && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm rounded-lg"
            >
              <div className="text-center">
                {isGameOver ? (
                  <motion.div
                    initial={{ scale: 0.9 }}
                    animate={{ scale: 1 }}
                    className="mb-4"
                  >
                    <h2 className="text-4xl font-black text-white italic tracking-tighter mb-2">GAME OVER</h2>
                    <p className="text-slate-400 mb-6 font-mono">Final Score: {score}</p>
                    <button
                      onClick={resetGame}
                      className="px-8 py-3 bg-cyan-500 text-slate-950 font-bold rounded-full hover:bg-cyan-400 transition-all hover:scale-105 active:scale-95 flex items-center gap-2 mx-auto"
                    >
                      <RefreshCw className="w-4 h-4" /> RESTART
                    </button>
                  </motion.div>
                ) : (
                  <button
                    onClick={() => setIsPaused(false)}
                    className="w-20 h-20 bg-cyan-500/20 border-2 border-cyan-500 rounded-full flex items-center justify-center hover:bg-cyan-500/30 transition-all group/btn"
                  >
                    <Play className="w-8 h-8 text-cyan-400 fill-cyan-400 group-hover/btn:scale-110 transition-transform" />
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex gap-4 items-center opacity-40 hover:opacity-100 transition-opacity">
        <p className="text-[10px] text-slate-500 font-mono flex items-center gap-2 uppercase tracking-widest">
          <kbd className="px-1.5 py-0.5 bg-slate-800 rounded border border-slate-700">ARROWS</kbd> to move
          <span className="w-1 h-1 bg-slate-700 rounded-full" />
          <kbd className="px-1.5 py-0.5 bg-slate-800 rounded border border-slate-700">SPACE</kbd> to pause
        </p>
      </div>
    </div>
  );
}
