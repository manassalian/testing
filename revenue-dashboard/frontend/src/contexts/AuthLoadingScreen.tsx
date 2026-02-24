import React, { useEffect, useRef } from 'react';

/**
 * AuthLoadingScreen — Constellation Typography
 * 
 * 1. Monoline strokes connect dot centers directly (geometric constellation style).
 * 2. Static presence (no draw-in) with flowing energy pulse.
 * 3. 2.4px stroke width matches dot diameter.
 * 4. Tighter 2-dot width modules for a more compact footprint.
 * 5. Corrected 'a' and 'g' designs with integer dot-snap.
 */

const S = 16;
const DOT_R = 1.2;
const STROKE_W = 2.4;

// Text drawing logic has been removed so these typings are no longer needed

const AuthLoadingScreen: React.FC = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const rafRef = useRef<number>(0);

    useEffect(() => {
        const canvas = canvasRef.current!;
        const ctx = canvas.getContext('2d')!;

        const BLINK_MS = 500;
        const PULSE_PER = 3000;
        const WAVE_PER = 5000;

        let W = 0, H = 0, Dpr = 1;
        let dots: [number, number][] = [];

        const build = () => {
            Dpr = window.devicePixelRatio || 1;
            W = window.innerWidth;
            H = window.innerHeight;
            canvas.width = W * Dpr;
            canvas.height = H * Dpr;
            canvas.style.width = `${W}px`;
            canvas.style.height = `${H}px`;
            ctx.setTransform(Dpr, 0, 0, Dpr, 0, 0);

            dots = [];
            for (let x = 0; x < W + S; x += S)
                for (let y = 0; y < H + S; y += S)
                    dots.push([x, y]);
        };

        build();
        window.addEventListener('resize', build);

        // Core Animation Constants (Continuous Wrap-around Wave)
        const RIPPLE_SPEED = 5.5;
        const RIPPLE_WIDTH = 180; // Slightly wider for smoother wrap transition
        const BASE_ALPHA = 0.28;
        const MAX_ALPHA = 1.0;

        let waveX = 0;

        const loop = () => {
            ctx.clearRect(0, 0, W, H);
            const now = performance.now();

            // 1. Seamless Wrap-around Motion
            // The wave now loops perfectly from edge to edge
            waveX = (waveX + RIPPLE_SPEED) % W;

            // 2. Draw Dots
            ctx.beginPath();
            const waveDots: [number, number, number][] = [];

            for (let i = 0; i < dots.length; i++) {
                const [x, y] = dots[i];

                // Wrap-around distance logic
                let d = Math.abs(x - waveX);
                if (d > W / 2) d = W - d;

                let boost = 0;
                if (d < RIPPLE_WIDTH) {
                    const t = 1 - d / RIPPLE_WIDTH;
                    boost = Math.pow(t, 4);
                }

                if (boost > 0.01) {
                    const alpha = Math.min(BASE_ALPHA + boost * 1.2, MAX_ALPHA);
                    waveDots.push([x, y, alpha]);
                } else {
                    ctx.moveTo(x + DOT_R, y);
                    ctx.arc(x, y, DOT_R, 0, Math.PI * 2);
                }
            }
            // Base background grid - brand-700
            ctx.fillStyle = `rgba(0, 119, 182, ${BASE_ALPHA})`;
            ctx.fill();

            // Background Wave pass - brand-700
            for (let i = 0; i < waveDots.length; i++) {
                const [x, y, a] = waveDots[i];
                ctx.beginPath();
                ctx.fillStyle = `rgba(0, 119, 182, ${a.toFixed(3)})`;
                ctx.arc(x, y, DOT_R, 0, Math.PI * 2);
                ctx.fill();
            }

            rafRef.current = requestAnimationFrame(loop);
        };

        rafRef.current = requestAnimationFrame(loop);
        return () => {
            cancelAnimationFrame(rafRef.current);
            window.removeEventListener('resize', build);
        };
    }, []);

    return (
        <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center text-brand-950" style={{ backgroundColor: '#f4f5fc' }}>
            <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none" />

            <div className="relative z-10 flex flex-col items-center gap-5 saturate-150">
                <span className="text-lg md:text-xl font-semibold text-brand-950 tracking-wide">
                    Redirecting to
                </span>

                <div className="flex items-center gap-3 md:gap-4 animate-in fade-in zoom-in-95 duration-1000 fill-mode-both">
                    {/* Brand Logo Asset */}
                    <img
                        src="/assets/logo.png"
                        alt="EG Logo"
                        className="w-10 h-10 md:w-12 md:h-12 object-contain"
                    />

                    <span className="text-3xl md:text-4xl font-bold text-brand-950 tracking-tighter">
                        EG INSIGHTS
                    </span>
                </div>
            </div>
        </div>
    );
};

export default AuthLoadingScreen;
