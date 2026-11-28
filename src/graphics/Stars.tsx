'use client';

import { useEffect, useRef } from 'react';
import { useMotion } from '@/hooks/useMotion';
import { detectQuality, prefersReducedMotion } from '@/hooks/useQuality';

/*
 * Star field, drawn once and moved by the compositor.
 *
 * Two depth layers are painted a single time into canvases twice the viewport
 * height (the pattern repeats, so the loop is seamless). CSS animations drift
 * them downward at different speeds (parallax depth); nothing is redrawn per
 * frame. Scrolling fast stretches the field vertically (a light "warp") through
 * one transform on the wrapper, written only while the scroll speed changes.
 */

const LAYERS = [
    { cls: 'stars-far', density: 0.55, size: [0.3, 1.0], alpha: [0.12, 0.45] },
    { cls: 'stars-near', density: 0.45, size: [0.7, 1.6], alpha: [0.25, 0.7] },
] as const;

function paint(canvas: HTMLCanvasElement, W: number, H: number, count: number, size: readonly number[], alpha: readonly number[]) {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * 2 * dpr);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.scale(dpr, dpr);
    ctx.fillStyle = '#fff';
    for (let i = 0; i < count; i++) {
        const x = Math.random() * W;
        const y = Math.random() * H;
        const s = size[0] + Math.random() * (size[1] - size[0]);
        ctx.globalAlpha = alpha[0] + Math.random() * (alpha[1] - alpha[0]);
        ctx.fillRect(x, y, s, s);
        ctx.fillRect(x, y + H, s, s); // second copy for the seamless loop
    }
}

export function StarsCanvas() {
    const wrapRef = useRef<HTMLDivElement>(null);
    const refs = [useRef<HTMLCanvasElement>(null), useRef<HTMLCanvasElement>(null)];
    const { state, subscribe } = useMotion();
    const stateRef = useRef(state);
    stateRef.current = state;

    useEffect(() => {
        const q = detectQuality();
        const mult = q === 'high' ? 1 : q === 'med' ? 0.65 : 0.45;
        let lastW = 0;
        const draw = () => {
            const W = window.innerWidth, H = window.innerHeight;
            if (Math.abs(W - lastW) < 40 && lastW) return; // ignore mobile URL-bar height jitter
            lastW = W;
            const base = W < 768 ? 90 : W < 1280 ? 160 : 240;
            LAYERS.forEach((l, i) => {
                const c = refs[i].current;
                if (c) paint(c, W, H, Math.round(base * l.density * mult), l.size, l.alpha);
            });
        };
        draw();
        let t: ReturnType<typeof setTimeout>;
        const onResize = () => { clearTimeout(t); t = setTimeout(draw, 200); };
        window.addEventListener('resize', onResize, { passive: true });

        let unsub = () => {};
        if (!prefersReducedMotion()) {
            let warp = 0, written = 0;
            unsub = subscribe(() => {
                const v = Math.abs(stateRef.current.scrollVelocity || 0);
                warp += (Math.min(v * 0.012, 0.22) - warp) * 0.1;
                if (Math.abs(warp - written) < 0.002) return;
                written = warp;
                if (wrapRef.current) wrapRef.current.style.transform = warp < 0.003 ? '' : `scaleY(${(1 + warp).toFixed(3)})`;
            });
        }
        return () => { window.removeEventListener('resize', onResize); clearTimeout(t); unsub(); };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [subscribe]);

    return (
        <div ref={wrapRef} className="stars-wrap absolute inset-0 pointer-events-none" aria-hidden="true">
            {LAYERS.map((l, i) => (
                <canvas key={l.cls} ref={refs[i]} className={`stars-layer ${l.cls}`} />
            ))}
        </div>
    );
}
