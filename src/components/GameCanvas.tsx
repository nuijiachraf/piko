'use client';
import React, { useEffect, useRef, useState } from 'react';
import { useWallet } from './WalletProvider'; // make sure path is correct

type Props = {
  onGameOver?: () => void;
};

export default function GameCanvas({ onGameOver }: Props) {
  const { walletAddress } = useWallet();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [score, setScore] = useState(0);

  const stateRef = useRef({
    playerY: 0,
    playerVY: 0,
    isDucking: false,
    obstacles: [] as any[],
    speed: 5,
    lastSpawn: 0,
    time: 0,
    width: 1400,
    height: 300,
    groundedY: 230,
    jumpPower: -10,
  });

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;
    let raf = 0;
    let last = performance.now();

    // Images
    const runnerImg = new Image();
    runnerImg.src = '/images/runner.png';
    const obstacle1Img = new Image();
    obstacle1Img.src = '/images/obstacles/rock.png';
    const obstacle2Img = new Image();
    obstacle2Img.src = '/images/obstacles/tree.png';
    const bgImg = new Image();
    bgImg.src = '/images/background-start.png';

    function spawnObstacle(now: number) {
      const s = stateRef.current;
      const interval = Math.max(800, 1800 - s.speed * 60);
      if (now - s.lastSpawn > interval) {
        s.lastSpawn = now;
        const isTall = Math.random() < 0.3;
        const w = isTall ? 54 : 28;
        const h = isTall ? 21 : 20;
        // bird flies at head level (player standing height is 81), rock at ground level but visible
        const yOffset = isTall ? 60 : 20; 
        s.obstacles.push({
          x: s.width + 20,
          y: s.groundedY - h - yOffset,
          w,
          h,
          type: isTall ? 'tall' : 'small',
        });
      }
    }

    function step(now: number) {
      const s = stateRef.current;
      const dt = Math.min(40, now - last);
      last = now;
      s.time += dt;
      s.speed += dt * 0.0005;

      spawnObstacle(now);

      s.playerVY += 0.6;
      s.playerY += s.playerVY;
      if (s.playerY > 0) s.playerY = 0, s.playerVY = 0;

      // obstacles movement
      for (let i = s.obstacles.length - 1; i >= 0; i--) {
        s.obstacles[i].x -= s.speed;
        if (s.obstacles[i].x + s.obstacles[i].w < -50) s.obstacles.splice(i, 1);
      }

      const player = {
        x: 150,
        y: s.groundedY - 81 + s.playerY,
        w: 60,
        h: s.isDucking ? 40.5 : 81,
      };

      // collision detection
      for (const ob of s.obstacles) {
        if (
          player.x < ob.x + ob.w &&
          player.x + player.w > ob.x &&
          player.y < ob.y + ob.h &&
          player.y + player.h > ob.y
        ) {
          let coll = ob.type === 'tall' ? !s.isDucking : player.y + player.h > ob.y;
          if (coll) {
            cancelAnimationFrame(raf);

            console.log('Game over! Wallet:', walletAddress, 'Score:', Math.floor(s.time / 100));

            // Send score only if wallet is connected
            if (walletAddress) {
              fetch('/api/ranks', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  address: walletAddress,
                  score: Math.floor(s.time / 100),
                }),
              })
                .then(() => console.log('Score submitted!'))
                .catch(console.error);
            }

            onGameOver?.();
            return;
          }
        }
      }

      setScore(Math.floor(s.time / 100));

      // Drawing
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(bgImg, 0, 0, s.width, s.height);
      ctx.fillStyle = '#111';
      ctx.fillRect(0, s.groundedY + 70, s.width, 120);
      ctx.drawImage(runnerImg, player.x, player.y, player.w, player.h);
      for (const ob of s.obstacles) {
        const img = ob.type === 'tall' ? obstacle2Img : obstacle1Img;
        ctx.drawImage(img, ob.x, ob.y, ob.w, ob.h);
      }
      ctx.fillStyle = '#fff';
      ctx.font = '24px Inter, system-ui';
      ctx.fillText(`Score: ${Math.floor(s.time / 100)}`, 20, 36);

      raf = requestAnimationFrame(step);
    }

    raf = requestAnimationFrame(step);

    function onKeyDown(e: KeyboardEvent) {
      const s = stateRef.current;
      if ((e.key === ' ' || e.key === 'ArrowUp') && s.playerY === 0) s.playerVY = s.jumpPower;
      if (e.key === 'ArrowDown' || e.key === 'Control') s.isDucking = true;
    }

    function onKeyUp(e: KeyboardEvent) {
      if (e.key === 'ArrowDown' || e.key === 'Control') stateRef.current.isDucking = false;
    }

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [walletAddress, onGameOver]);

  return (
    <div style={{ background: '#000', borderRadius: 12, overflow: 'hidden' }}>
      <canvas 
        ref={canvasRef} 
        width={1400} 
        height={300} 
        style={{ display: 'block', width: '100%', height: 'auto' }} 
      />
      <div
        style={{
          padding: 8,
          display: 'flex',
          gap: 12,
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        Score: {score}
        <button
          onClick={() => onGameOver?.()}
          style={{ background: '#222', color: '#fff', border: 'none', padding: '6px 10px', borderRadius: 8 }}
        >
          Quit
        </button>
      </div>
    </div>
  );
}
