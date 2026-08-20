import React, { useState, useEffect, useRef } from 'react';
import { 
  Gamepad2, 
  Trophy, 
  RotateCcw, 
  Heart, 
  Shield, 
  Flame, 
  Sparkles, 
  Play, 
  Volume2, 
  Pause,
  Award
} from 'lucide-react';
import { sound } from '../utils/audio';

interface Bullet {
  x: number;
  y: number;
  speed: number;
  radius: number;
  type: 'dipirona' | 'paracetamol';
}

interface Enemy {
  x: number;
  y: number;
  radius: number;
  speed: number;
  hp: number;
  maxHp: number;
  type: 'rino' | 'rota' | 'gripe' | 'misteriosa';
  color: string;
  wobbleOffset: number;
  points: number;
}

interface PowerUp {
  x: number;
  y: number;
  radius: number;
  type: 'agua' | 'canja' | 'meia';
  speed: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
  life: number;
}

export const VirusArcadeGame: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [gameState, setGameState] = useState<'menu' | 'playing' | 'gameover'>('menu');
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [wave, setWave] = useState(1);
  const [health, setHealth] = useState(100);
  const [shieldTime, setShieldTime] = useState(0);

  const gameStateRef = useRef({
    state: 'menu',
    score: 0,
    health: 100,
    shieldTime: 0,
    playerX: 200,
    playerY: 420,
    playerRadius: 18,
    bullets: [] as Bullet[],
    enemies: [] as Enemy[],
    powerUps: [] as PowerUp[],
    particles: [] as Particle[],
    lastShotTime: 0,
    lastEnemySpawn: 0,
    wave: 1,
  });

  useEffect(() => {
    const saved = localStorage.getItem('virose_high_score');
    if (saved) setHighScore(Number(saved));
  }, []);

  const startGame = () => {
    sound.playClick();
    const canvas = canvasRef.current;
    const initialX = canvas ? canvas.width / 2 : 200;
    const initialY = canvas ? canvas.height - 50 : 420;

    gameStateRef.current = {
      state: 'playing',
      score: 0,
      health: 100,
      shieldTime: 0,
      playerX: initialX,
      playerY: initialY,
      playerRadius: 18,
      bullets: [],
      enemies: [],
      powerUps: [],
      particles: [],
      lastShotTime: 0,
      lastEnemySpawn: 0,
      wave: 1,
    };

    setScore(0);
    setHealth(100);
    setWave(1);
    setGameState('playing');
  };

  // Main Canvas Game Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;

    const handleMouseMove = (e: MouseEvent) => {
      if (gameStateRef.current.state !== 'playing') return;
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;
      gameStateRef.current.playerX = (e.clientX - rect.left) * scaleX;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (gameStateRef.current.state !== 'playing') return;
      const rect = canvas.getBoundingClientRect();
      const touch = e.touches[0];
      if (touch) {
        const scaleX = canvas.width / rect.width;
        gameStateRef.current.playerX = (touch.clientX - rect.left) * scaleX;
      }
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('touchmove', handleTouchMove, { passive: true });

    let lastTime = performance.now();

    const loop = (currentTime: number) => {
      const dt = Math.min((currentTime - lastTime) / 1000, 0.1);
      lastTime = currentTime;

      const ref = gameStateRef.current;

      // Update Screen Dimensions dynamically if needed
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Background Grid / Blood vessel aesthetic
      ctx.fillStyle = '#090d16';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw light pulsating cells in background
      ctx.strokeStyle = 'rgba(16, 185, 129, 0.05)';
      ctx.lineWidth = 1;
      for (let i = 0; i < canvas.width; i += 30) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, canvas.height);
        ctx.stroke();
      }

      if (ref.state === 'playing') {
        // Decrement Shield
        if (ref.shieldTime > 0) {
          ref.shieldTime -= dt;
          setShieldTime(Math.ceil(ref.shieldTime));
        }

        // Auto Fire Bullets
        if (currentTime - ref.lastShotTime > 180) {
          ref.lastShotTime = currentTime;
          ref.bullets.push({
            x: ref.playerX,
            y: ref.playerY - 15,
            speed: 480,
            radius: 5,
            type: Math.random() > 0.5 ? 'dipirona' : 'paracetamol',
          });
          sound.playLaser();
        }

        // Spawn Enemies
        const spawnInterval = Math.max(700 - ref.wave * 40, 300);
        if (currentTime - ref.lastEnemySpawn > spawnInterval) {
          ref.lastEnemySpawn = currentTime;
          const enemyTypes = [
            { type: 'rino', radius: 14, hp: 1, color: '#10b981', points: 10, speed: 110 + ref.wave * 10 },
            { type: 'rota', radius: 18, hp: 2, color: '#f59e0b', points: 25, speed: 85 + ref.wave * 8 },
            { type: 'gripe', radius: 22, hp: 3, color: '#ef4444', points: 50, speed: 70 + ref.wave * 6 },
            { type: 'misteriosa', radius: 26, hp: 5, color: '#a855f7', points: 100, speed: 55 + ref.wave * 5 },
          ] as const;

          const chosen = enemyTypes[Math.floor(Math.random() * (ref.wave > 3 ? 4 : ref.wave > 1 ? 3 : 2))];
          const spawnX = Math.random() * (canvas.width - chosen.radius * 2) + chosen.radius;

          ref.enemies.push({
            x: spawnX,
            y: -chosen.radius,
            radius: chosen.radius,
            hp: chosen.hp,
            maxHp: chosen.hp,
            speed: chosen.speed,
            type: chosen.type,
            color: chosen.color,
            wobbleOffset: Math.random() * Math.PI * 2,
            points: chosen.points,
          });
        }

        // Update Bullets
        for (let i = ref.bullets.length - 1; i >= 0; i--) {
          const b = ref.bullets[i];
          b.y -= b.speed * dt;
          if (b.y < -10) {
            ref.bullets.splice(i, 1);
            continue;
          }

          // Bullet Rendering (Capsule Pill)
          ctx.save();
          ctx.translate(b.x, b.y);
          ctx.beginPath();
          ctx.roundRect(-3, -8, 6, 16, 3);
          ctx.fillStyle = b.type === 'dipirona' ? '#38bdf8' : '#f43f5e';
          ctx.fill();
          ctx.shadowColor = b.type === 'dipirona' ? '#38bdf8' : '#f43f5e';
          ctx.shadowBlur = 8;
          ctx.restore();

          // Bullet vs Enemy Collision
          for (let j = ref.enemies.length - 1; j >= 0; j--) {
            const e = ref.enemies[j];
            const dist = Math.hypot(b.x - e.x, b.y - e.y);
            if (dist < b.radius + e.radius) {
              e.hp -= 1;
              ref.bullets.splice(i, 1);

              // Particle hit effect
              for (let p = 0; p < 4; p++) {
                ref.particles.push({
                  x: e.x,
                  y: e.y,
                  vx: (Math.random() - 0.5) * 150,
                  vy: (Math.random() - 0.5) * 150,
                  radius: Math.random() * 2 + 1,
                  color: e.color,
                  alpha: 1,
                  life: 0.3,
                });
              }

              if (e.hp <= 0) {
                // Enemy Killed
                sound.playExplosion();
                ref.score += e.points;
                setScore(ref.score);

                // Wave increment check
                const newWave = Math.floor(ref.score / 300) + 1;
                if (newWave > ref.wave) {
                  ref.wave = newWave;
                  setWave(newWave);
                  sound.playPowerup();
                }

                // Chance to drop powerup
                if (Math.random() < 0.25) {
                  const pTypes = ['agua', 'canja', 'meia'] as const;
                  ref.powerUps.push({
                    x: e.x,
                    y: e.y,
                    radius: 12,
                    type: pTypes[Math.floor(Math.random() * pTypes.length)],
                    speed: 120,
                  });
                }

                // Big Explosion particles
                for (let p = 0; p < 12; p++) {
                  ref.particles.push({
                    x: e.x,
                    y: e.y,
                    vx: (Math.random() - 0.5) * 220,
                    vy: (Math.random() - 0.5) * 220,
                    radius: Math.random() * 3 + 2,
                    color: e.color,
                    alpha: 1,
                    life: 0.5,
                  });
                }

                ref.enemies.splice(j, 1);
              }
              break;
            }
          }
        }

        // Update Enemies
        for (let i = ref.enemies.length - 1; i >= 0; i--) {
          const e = ref.enemies[i];
          e.y += e.speed * dt;
          e.x += Math.sin(currentTime * 0.005 + e.wobbleOffset) * 0.8;

          // Enemy reached bottom
          if (e.y > canvas.height + e.radius) {
            ref.enemies.splice(i, 1);
            if (ref.shieldTime <= 0) {
              ref.health = Math.max(0, ref.health - 15);
              setHealth(ref.health);
              if (ref.health <= 0) {
                handleGameOver();
              }
            }
            continue;
          }

          // Enemy vs Player collision
          const distToPlayer = Math.hypot(e.x - ref.playerX, e.y - ref.playerY);
          if (distToPlayer < e.radius + ref.playerRadius) {
            ref.enemies.splice(i, 1);
            if (ref.shieldTime <= 0) {
              ref.health = Math.max(0, ref.health - 25);
              setHealth(ref.health);
              sound.playExplosion();
              if (ref.health <= 0) {
                handleGameOver();
              }
            }
            continue;
          }

          // Draw Enemy Virus
          ctx.save();
          ctx.translate(e.x, e.y);
          ctx.beginPath();
          ctx.arc(0, 0, e.radius, 0, Math.PI * 2);
          ctx.fillStyle = e.color;
          ctx.shadowColor = e.color;
          ctx.shadowBlur = 10;
          ctx.fill();

          // Spikes
          ctx.strokeStyle = e.color;
          ctx.lineWidth = 2.5;
          for (let s = 0; s < 8; s++) {
            const angle = (s * Math.PI) / 4 + currentTime * 0.002;
            const spikeX = Math.cos(angle) * (e.radius + 5);
            const spikeY = Math.sin(angle) * (e.radius + 5);
            ctx.beginPath();
            ctx.moveTo(Math.cos(angle) * e.radius, Math.sin(angle) * e.radius);
            ctx.lineTo(spikeX, spikeY);
            ctx.stroke();
          }

          // Face eyes
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(-e.radius * 0.3, -2, 2.5, 0, Math.PI * 2);
          ctx.arc(e.radius * 0.3, -2, 2.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#0f172a';
          ctx.beginPath();
          ctx.arc(-e.radius * 0.3, -2, 1, 0, Math.PI * 2);
          ctx.arc(e.radius * 0.3, -2, 1, 0, Math.PI * 2);
          ctx.fill();

          ctx.restore();
        }

        // Update Powerups
        for (let i = ref.powerUps.length - 1; i >= 0; i--) {
          const p = ref.powerUps[i];
          p.y += p.speed * dt;
          if (p.y > canvas.height + 20) {
            ref.powerUps.splice(i, 1);
            continue;
          }

          // Check Player Pickup
          const distToPlayer = Math.hypot(p.x - ref.playerX, p.y - ref.playerY);
          if (distToPlayer < p.radius + ref.playerRadius) {
            sound.playPowerup();
            if (p.type === 'agua') {
              ref.health = Math.min(100, ref.health + 30);
              setHealth(ref.health);
            } else if (p.type === 'canja') {
              ref.shieldTime = 6;
              setShieldTime(6);
            } else if (p.type === 'meia') {
              // Bomb: Clear all enemies
              sound.playExplosion();
              ref.enemies.forEach((en) => {
                ref.score += en.points;
              });
              ref.enemies = [];
              setScore(ref.score);
            }
            ref.powerUps.splice(i, 1);
            continue;
          }

          // Draw PowerUp
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.beginPath();
          ctx.arc(0, 0, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = p.type === 'agua' ? '#0284c7' : p.type === 'canja' ? '#eab308' : '#ec4899';
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.font = '10px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(p.type === 'agua' ? '💧' : p.type === 'canja' ? '🍲' : '🧦', 0, 0);
          ctx.restore();
        }

        // Draw Player (White Blood Cell / Super Leucócito)
        ctx.save();
        ctx.translate(ref.playerX, ref.playerY);

        // Shield Aura
        if (ref.shieldTime > 0) {
          ctx.beginPath();
          ctx.arc(0, 0, ref.playerRadius + 10, 0, Math.PI * 2);
          ctx.strokeStyle = '#38bdf8';
          ctx.lineWidth = 3;
          ctx.shadowColor = '#38bdf8';
          ctx.shadowBlur = 12;
          ctx.stroke();
        }

        // Player Body
        ctx.beginPath();
        ctx.arc(0, 0, ref.playerRadius, 0, Math.PI * 2);
        ctx.fillStyle = '#f8fafc';
        ctx.shadowColor = '#10b981';
        ctx.shadowBlur = 15;
        ctx.fill();

        // Medical Cross on Player
        ctx.fillStyle = '#10b981';
        ctx.fillRect(-2.5, -8, 5, 16);
        ctx.fillRect(-8, -2.5, 16, 5);

        ctx.restore();
      }

      // Update Particles
      for (let i = ref.particles.length - 1; i >= 0; i--) {
        const p = ref.particles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.alpha -= dt / p.life;
        if (p.alpha <= 0) {
          ref.particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
        ctx.restore();
      }

      animationId = requestAnimationFrame(loop);
    };

    animationId = requestAnimationFrame(loop);

    const handleGameOver = () => {
      gameStateRef.current.state = 'gameover';
      setGameState('gameover');
      const finalScore = gameStateRef.current.score;
      const currentHigh = Number(localStorage.getItem('virose_high_score') || 0);
      if (finalScore > currentHigh) {
        localStorage.setItem('virose_high_score', String(finalScore));
        setHighScore(finalScore);
      }
    };

    return () => {
      cancelAnimationFrame(animationId);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('touchmove', handleTouchMove);
    };
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Title */}
      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-semibold border border-emerald-200 mb-2">
          <Gamepad2 className="w-4 h-4 text-emerald-600" />
          <span>Mini-Game Retro Arcade</span>
        </div>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">
          Guerra à Virose: Defenda o Organismo
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 max-w-lg mx-auto mt-1">
          Controle o Super Leucócito com o mouse ou toque. Dispare Dipirona e Paracetamol e colete água para sobreviver!
        </p>
      </div>

      {/* Game Card Container */}
      <div className="bg-slate-900 rounded-2xl p-4 sm:p-6 border border-slate-800 shadow-2xl max-w-lg mx-auto">
        {/* HUD Top Bar */}
        <div className="flex items-center justify-between text-xs font-mono text-white mb-3 bg-slate-950/80 p-3 rounded-xl border border-slate-800">
          <div className="flex items-center gap-1.5">
            <Heart className={`w-4 h-4 ${health > 30 ? 'text-emerald-400' : 'text-red-500 animate-pulse'}`} />
            <span className="font-bold">{health}%</span>
          </div>
          <div className="flex items-center gap-1.5 text-amber-400 font-bold">
            <Trophy className="w-4 h-4" />
            <span>{score} PTS</span>
          </div>
          <div className="text-slate-400">
            WAVE <span className="text-emerald-400 font-bold">{wave}</span>
          </div>
          {shieldTime > 0 && (
            <div className="flex items-center gap-1 text-sky-400 font-bold animate-pulse">
              <Shield className="w-4 h-4" />
              <span>{shieldTime}s</span>
            </div>
          )}
        </div>

        {/* Canvas Arena */}
        <div className="relative rounded-xl overflow-hidden border-2 border-slate-800 bg-slate-950 aspect-[4/5] w-full max-h-[500px]">
          <canvas
            ref={canvasRef}
            width={400}
            height={500}
            className="w-full h-full block cursor-crosshair touch-none"
          />

          {/* Menu Overlay */}
          {gameState === 'menu' && (
            <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-xs flex flex-col items-center justify-center p-6 text-center text-white">
              <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mb-4">
                <Flame className="w-8 h-8 animate-bounce" />
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-1">
                GUERRA À VIROSE
              </h3>
              <p className="text-xs text-slate-400 max-w-xs mb-6 leading-relaxed">
                Destrua os vírus antes que eles atinjam seus órgãos vitais. Colete água 💧 e canja 🍲!
              </p>

              <button
                id="btn-start-arcade"
                onClick={startGame}
                className="py-3 px-8 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black text-sm uppercase tracking-wider shadow-lg shadow-emerald-500/30 transition-all transform active:scale-95 cursor-pointer flex items-center gap-2"
              >
                <Play className="w-4 h-4 fill-slate-950" />
                <span>Começar Partida</span>
              </button>

              {highScore > 0 && (
                <div className="mt-4 text-[11px] font-mono text-amber-400 flex items-center gap-1">
                  <Trophy className="w-3.5 h-3.5" />
                  <span>Recorde Pessoal: {highScore} pts</span>
                </div>
              )}
            </div>
          )}

          {/* Game Over Overlay */}
          {gameState === 'gameover' && (
            <div className="absolute inset-0 bg-slate-950/95 backdrop-blur-xs flex flex-col items-center justify-center p-6 text-center text-white">
              <div className="w-14 h-14 rounded-2xl bg-red-500/20 text-red-400 border border-red-500/40 flex items-center justify-center mb-3">
                <Heart className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-black text-red-400 mb-1">
                VOCÊ PEGOU VIROSE!
              </h3>
              <p className="text-xs text-slate-400 mb-4">
                O corpo não resistiu e pediu 3 dias de atestado.
              </p>

              <div className="bg-slate-900 p-3.5 rounded-xl border border-slate-800 w-full max-w-xs mb-5 space-y-1 text-xs font-mono">
                <div className="flex justify-between text-slate-400">
                  <span>Pontuação Final:</span>
                  <span className="font-bold text-white">{score}</span>
                </div>
                <div className="flex justify-between text-amber-400">
                  <span>Maior Recorde:</span>
                  <span className="font-bold">{highScore}</span>
                </div>
              </div>

              <button
                id="btn-restart-arcade"
                onClick={startGame}
                className="py-3 px-8 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black text-sm uppercase tracking-wider shadow-lg shadow-emerald-500/30 transition-all transform active:scale-95 cursor-pointer flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Tomar Dipirona & Jogar de Novo</span>
              </button>
            </div>
          )}
        </div>

        {/* Legend / Controls note */}
        <div className="mt-4 grid grid-cols-3 gap-2 text-[11px] font-medium text-slate-400 text-center">
          <div className="bg-slate-950/60 p-2 rounded-lg border border-slate-800/80">
            💧 <span className="text-slate-300">Água:</span> +30% Vida
          </div>
          <div className="bg-slate-950/60 p-2 rounded-lg border border-slate-800/80">
            🍲 <span className="text-slate-300">Canja:</span> Escudo 6s
          </div>
          <div className="bg-slate-950/60 p-2 rounded-lg border border-slate-800/80">
            🧦 <span className="text-slate-300">Meia:</span> Limpa Tela
          </div>
        </div>
      </div>
    </div>
  );
};
