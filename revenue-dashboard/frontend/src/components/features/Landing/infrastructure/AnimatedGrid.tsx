import React, { useEffect, useRef } from 'react';

// ─── High-DPI Smooth Reactive Grid ──────────────────────────────────────────
// A premium, silk-smooth dot grid that reacts to the mouse with zero "trippiness".
export const AnimatedGrid: React.FC<{
    cardRef?: React.RefObject<HTMLDivElement | null>;
    maskRef?: React.RefObject<HTMLElement | null>;
    inverted?: boolean;
}> = ({ cardRef, maskRef, inverted }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const rafRef = useRef<number>(0);

    // Interaction state
    const mouseRef = useRef({ x: -1000, y: -1000, active: false });
    const ripplesRef = useRef<Array<{ x: number, y: number, r: number, life: number }>>([]);
    const smoothMouseRef = useRef({ x: -1000, y: -1000 });

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // ── Tuning constants ────────────────────────────────────────────
        const SPACING = 16;
        const BASE_R = 1.3;
        const FADE_SPEED = 0.12;
        const RIPPLE_SPEED = 5.5;
        const RIPPLE_WIDTH = 120;
        const MOUSE_DIST = 100;
        const RIPPLE_START_OFFSET = 64;

        let W = 0, H = 0, Dpr = 1;
        let dots: [number, number, number][] = [];

        const resize = () => {
            Dpr = window.devicePixelRatio || 1;
            W = window.innerWidth;
            H = window.innerHeight;
            canvas.width = W * Dpr;
            canvas.height = H * Dpr;
            canvas.style.width = `${W}px`;
            canvas.style.height = `${H}px`;
            ctx.scale(Dpr, Dpr);
            dots = [];
            for (let x = 0; x < W + SPACING; x += SPACING) {
                for (let y = 0; y < H + SPACING; y += SPACING) {
                    dots.push([x, y, 0]);
                }
            }
        };
        resize();

        const isOverCard = (x: number, y: number) => {
            if (!cardRef || !cardRef.current) return false;
            const r = cardRef.current.getBoundingClientRect();
            return (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom);
        };

        const handleMove = (e: MouseEvent) => {
            if (isOverCard(e.clientX, e.clientY)) {
                mouseRef.current.active = false;
                return;
            }
            mouseRef.current = { x: e.clientX, y: e.clientY, active: true };
        };

        const handleClick = (e: MouseEvent) => {
            if (isOverCard(e.clientX, e.clientY)) return;
            ripplesRef.current.push({ x: e.clientX, y: e.clientY, r: 0, life: 10.0 });
        };

        const handleLeave = () => {
            mouseRef.current.active = false;
        };

        window.addEventListener('resize', resize);
        window.addEventListener('mousemove', handleMove);
        window.addEventListener('click', handleClick);
        document.addEventListener('mouseleave', handleLeave);

        const loop = () => {
            ctx.clearRect(0, 0, W, H);

            const activeRipples = ripplesRef.current;
            for (let i = activeRipples.length - 1; i >= 0; i--) {
                const rp = activeRipples[i];
                rp.r += RIPPLE_SPEED;
                rp.life -= 0.01;
                if (rp.life <= 0 || rp.r > Math.max(W, H) * 1.5) activeRipples.splice(i, 1);
            }

            if (mouseRef.current.active) {
                smoothMouseRef.current.x += (mouseRef.current.x - smoothMouseRef.current.x) * FADE_SPEED;
                smoothMouseRef.current.y += (mouseRef.current.y - smoothMouseRef.current.y) * FADE_SPEED;
            } else {
                smoothMouseRef.current.x += (-2000 - smoothMouseRef.current.x) * (FADE_SPEED * 0.5);
                smoothMouseRef.current.y += (-2000 - smoothMouseRef.current.y) * (FADE_SPEED * 0.5);
            }

            const smx = smoothMouseRef.current.x;
            const smy = smoothMouseRef.current.y;

            const hoverDots: [number, number, number][] = [];
            const rippleDots: [number, number, number][] = [];

            ctx.beginPath();
            if (inverted) {
                ctx.globalAlpha = 0.18;
                ctx.fillStyle = '#cbd5e1';
            } else {
                ctx.globalAlpha = 0.28;
                ctx.fillStyle = '#0077b6';
            }

            let maskRect: DOMRect | null = null;
            if (maskRef?.current) {
                maskRect = maskRef.current.getBoundingClientRect();
            }

            for (let i = 0; i < dots.length; i++) {
                const dot = dots[i];
                if (maskRect) {
                    if (dot[0] < maskRect.left || dot[0] > maskRect.right || dot[1] < maskRect.top || dot[1] > maskRect.bottom) {
                        continue;
                    }
                }
                if (dot.length < 4) (dot as number[]).push(0);

                const mdx = dot[0] - smx;
                const mdy = dot[1] - smy;
                const md2 = mdx * mdx + mdy * mdy;
                let targetHover = 0;
                if (md2 < MOUSE_DIST * MOUSE_DIST) {
                    const t = 1 - Math.sqrt(md2) / MOUSE_DIST;
                    targetHover = t * t;
                }
                (dot as number[])[3] += (targetHover - (dot as number[])[3]) * 0.18;

                let targetRipple = 0;
                for (let j = 0; j < activeRipples.length; j++) {
                    const rp = activeRipples[j];
                    if (rp.r < RIPPLE_START_OFFSET) continue;

                    const rdx = dot[0] - rp.x;
                    const rdy = dot[1] - rp.y;
                    const rd = Math.sqrt(rdx * rdx + rdy * rdy);
                    const distFromWave = Math.abs(rd - rp.r);
                    if (distFromWave < RIPPLE_WIDTH) {
                        const pulse = (1 - distFromWave / RIPPLE_WIDTH) * rp.life;
                        targetRipple = Math.max(targetRipple, pulse * pulse);
                    }
                }
                dot[2] += (targetRipple - dot[2]) * 0.18;

                const hv = (dot as number[])[3];
                const rv = dot[2];

                if (hv > 0.01) {
                    hoverDots.push([dot[0], dot[1], hv]);
                } else if (rv > 0.01) {
                    rippleDots.push([dot[0], dot[1], rv]);
                } else {
                    ctx.moveTo(dot[0] + BASE_R, dot[1]);
                    ctx.arc(dot[0], dot[1], BASE_R, 0, Math.PI * 2);
                }
            }
            ctx.fill();

            for (let i = 0; i < rippleDots.length; i++) {
                const [x, y, a] = rippleDots[i];
                ctx.beginPath();
                if (inverted) {
                    ctx.globalAlpha = Math.min(0.08 + a * 0.40, 0.90);
                    ctx.fillStyle = '#94a3b8';
                } else {
                    ctx.globalAlpha = Math.min(0.35 + a * 0.65, 0.95);
                    ctx.fillStyle = '#0077b6';
                }
                ctx.arc(x, y, BASE_R, 0, Math.PI * 2);
                ctx.fill();
            }

            for (let i = 0; i < hoverDots.length; i++) {
                const [x, y, t] = hoverDots[i];
                ctx.beginPath();
                if (inverted) {
                    ctx.globalAlpha = Math.max(0.01, 0.08 - t * 0.07);
                    ctx.fillStyle = '#cbd5e1';
                } else {
                    ctx.globalAlpha = Math.max(0.05, 0.28 - t * 0.23);
                    ctx.fillStyle = '#0077b6';
                }
                ctx.arc(x, y, BASE_R, 0, Math.PI * 2);
                ctx.fill();
            }

            ctx.globalAlpha = 1.0;

            rafRef.current = requestAnimationFrame(loop);
        };

        rafRef.current = requestAnimationFrame(loop);
        return () => {
            cancelAnimationFrame(rafRef.current);
            window.removeEventListener('resize', resize);
            window.removeEventListener('mousemove', handleMove);
            window.removeEventListener('click', handleClick);
            document.removeEventListener('mouseleave', handleLeave);
        };
    }, [cardRef, maskRef, inverted]);

    return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none select-none" />;
};
