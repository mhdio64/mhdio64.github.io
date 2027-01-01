'use client';

import React, { useEffect, useRef } from 'react';
import { useWorkspace } from './WorkspaceProvider';

const GLYPHS = '01>_/|:;#$[]-+Mabcdef01';

interface Drop {
  y: number;
  speed: number;
  bright: boolean;
  tailLen: number;
  active: boolean;
}

export function TerminalRain() {
  const { rainEnabled, theme } = useWorkspace();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !rainEnabled) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isPcb = theme === 'pcb';
    const tipBright = isPcb ? 'rgba(242, 200, 165, 0.72)' : 'rgba(255, 132, 132, 0.80)';
    const tipNormal = isPcb ? 'rgba(216, 162, 123, 0.56)' : 'rgba(255, 78, 78, 0.62)';
    const bodyBright = isPcb ? 'rgba(200, 144, 104, 0.42)' : 'rgba(220, 18, 18, 0.46)';
    const bodyNormal = isPcb ? 'rgba(148, 174, 178, 0.28)' : 'rgba(196, 8, 8, 0.34)';
    const trailRgb = isPcb ? '200, 144, 104' : '208, 8, 8';

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const colWidth = 24;
    const fontSize = 13;
    let width = 0;
    let height = 0;
    let drops: Drop[] = [];
    let rafId = 0;
    let lastTick = 0;

    const setup = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = `600 ${fontSize}px var(--font-jetbrains-mono), ui-monospace, monospace`;
      ctx.textBaseline = 'top';

      const maxRows = Math.max(20, Math.ceil(height / fontSize));
      const cols = Math.ceil(width / colWidth);
      drops = Array.from({ length: cols }, (_, i) => ({
        y: Math.random() * maxRows,
        speed: 0.48 + Math.random() * 0.52,
        bright: Math.random() > 0.65,
        tailLen: 9 + Math.floor(Math.random() * 11),
        active: (i * 11 + 5) % 10 > 1,
      }));
    };

    const drawSeededTrails = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < drops.length; i++) {
        const drop = drops[i];
        if (!drop.active) continue;
        const x = i * colWidth + 5;
        const headRow = Math.floor(drop.y);
        for (let t = 0; t < drop.tailLen; t++) {
          const py = (headRow - t) * fontSize;
          if (py < -fontSize || py > height) continue;
          const ch = GLYPHS[(i * 17 + Math.abs(headRow - t) * 5) % GLYPHS.length];
          if (t === 0) {
            ctx.fillStyle = drop.bright ? tipBright : tipNormal;
          } else {
            const ratio = 1 - t / drop.tailLen;
            const alpha = Math.max(0.05, ratio * (drop.bright ? 0.42 : 0.28));
            ctx.fillStyle = `rgba(${trailRgb}, ${alpha.toFixed(3)})`;
          }
          ctx.fillText(ch, x, py);
        }
      }
    };

    const tick = (now: number) => {
      if (document.hidden) {
        rafId = requestAnimationFrame(tick);
        return;
      }
      if (now - lastTick < 40) {
        rafId = requestAnimationFrame(tick);
        return;
      }
      lastTick = now;

      // Soft alpha fade keeps canvas transparent over .bg-grid while leaving rich crimson tails
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0, 0, 0, 0.055)';
      ctx.fillRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'source-over';

      const maxRows = height / fontSize;

      for (let i = 0; i < drops.length; i++) {
        const drop = drops[i];
        if (!drop.active) continue;

        const prevRow = Math.floor(drop.y);
        drop.y += drop.speed;
        const row = Math.floor(drop.y);

        if (row !== prevRow && row >= 0 && row < maxRows + 2) {
          const x = i * colWidth + 5;
          const prevY = prevRow * fontSize;
          // Paint the previous head in deep crimson so only the moving tip glows bright
          if (prevY >= 0 && prevY < height) {
            const trailCh = GLYPHS[(i * 7 + prevRow * 3) % GLYPHS.length];
            ctx.fillStyle = drop.bright ? bodyBright : bodyNormal;
            ctx.fillText(trailCh, x, prevY);
          }

          const y = row * fontSize;
          const ch = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          ctx.fillStyle = drop.bright ? tipBright : tipNormal;
          ctx.fillText(ch, x, y);
        }

        if (row > maxRows + drop.tailLen + Math.random() * 12) {
          drop.y = -2 - Math.random() * 14;
          drop.speed = 0.45 + Math.random() * 0.55;
          drop.bright = Math.random() > 0.65;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    setup();
    drawSeededTrails();
    if (!reducedMotion) {
      rafId = requestAnimationFrame(tick);
    }

    const onResize = () => {
      setup();
      drawSeededTrails();
    };
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }, [rainEnabled, theme]);

  if (!rainEnabled) return null;

  return <canvas ref={canvasRef} aria-hidden="true" className="bg-rain" />;
}
