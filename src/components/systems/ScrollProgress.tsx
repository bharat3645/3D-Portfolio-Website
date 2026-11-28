'use client';

import { useEffect, useRef } from 'react';

/**
 * Page-wide scroll progress rail. Where the browser supports scroll-driven
 * animations it runs entirely on the compositor (CSS `animation-timeline:
 * scroll()`), so it costs nothing on the main thread while scrolling. Elsewhere
 * it follows the scroll position once per frame. Lenis already smooths the
 * scroll itself, so no spring is layered on top (that read as a lag).
 */
export function ScrollProgress() {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (typeof CSS !== 'undefined' && CSS.supports?.('animation-timeline: scroll()')) return;
        const el = ref.current;
        if (!el) return;
        let raf = 0;
        const update = () => {
            raf = 0;
            const max = document.documentElement.scrollHeight - window.innerHeight;
            el.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
        };
        const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll, { passive: true });
        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
        };
    }, []);

    return <div ref={ref} aria-hidden="true" className="scroll-rail" />;
}
