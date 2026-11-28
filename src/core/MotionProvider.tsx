'use client';

import React, { createContext, useEffect, useRef } from 'react';
import Lenis from 'lenis';

interface MotionState {
    scrollY: number;
    /** Scroll speed in px per frame (signed). */
    scrollVelocity: number;
    /** 0 to 1 */
    scrollProgress: number;
    time: number;
}

interface MotionContextType {
    /** Live values, mutated every frame. Read inside a subscriber, never during render. */
    state: MotionState;
    /** Subscribe to the single shared animation frame. Returns an unsubscribe function. */
    subscribe: (fn: (time: number) => void) => () => void;
}

export const MotionContext = createContext<MotionContextType | null>(null);

/*
 * Scrolling.
 *
 * Mouse wheels get Lenis smoothing: each notch glides instead of jumping. Touch
 * screens and precision touchpads already deliver smooth, inertial input, so
 * they scroll natively (smoothing them again is what makes trackpad scrolling
 * feel late and floaty). Reduced-motion users get plain native scrolling.
 */

// A wheel notch reports wheelDelta in steps of 120. Touchpads report fine-grained
// deltas. Once a touchpad-like event is seen, the next 250 ms stay native so a
// gesture is never split between the two modes.
let touchpadUntil = 0;
function isTouchpad(e: WheelEvent | TouchEvent) {
    if (!('deltaY' in e)) return false;
    const legacy = (e as WheelEvent & { wheelDeltaY?: number }).wheelDeltaY;
    const fine = legacy !== undefined && legacy !== 0
        ? Math.abs(legacy) % 120 !== 0
        : e.deltaMode === 0 && !Number.isInteger(e.deltaY);
    const now = performance.now();
    if (fine) touchpadUntil = now + 250;
    return fine || now < touchpadUntil;
}

export function MotionProvider({ children }: { children: React.ReactNode }) {
    const values = useRef<MotionState>({ scrollY: 0, scrollVelocity: 0, scrollProgress: 0, time: 0 });
    const subs = useRef(new Set<(time: number) => void>());
    const subscribe = useRef((fn: (time: number) => void) => {
        subs.current.add(fn);
        return () => { subs.current.delete(fn); };
    }).current;

    useEffect(() => {
        const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

        let lenis: Lenis | null = null;
        if (!reduced) {
            lenis = new Lenis({
                lerp: 0.1,
                smoothWheel: true,
                syncTouch: false,
                wheelMultiplier: 1,
                autoRaf: false,
                stopInertiaOnNavigate: true,
                virtualScroll: ({ event }) => {
                    if (lenis && event.type === 'wheel') lenis.options.smoothWheel = !isTouchpad(event);
                    return true;
                },
            });
            (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
        }

        // In-page links glide to their section and update the URL hash.
        const onAnchor = (e: MouseEvent) => {
            if (!lenis || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
            const a = (e.target as HTMLElement | null)?.closest?.('a[href*="#"]') as HTMLAnchorElement | null;
            if (!a) return;
            const url = new URL(a.href, location.href);
            if (url.pathname !== location.pathname || !url.hash) return;
            const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
            if (!target) return;
            e.preventDefault();
            lenis.scrollTo(target, { offset: -24, duration: 1.2, easing: (t: number) => 1 - Math.pow(1 - t, 4) });
            history.pushState(null, '', url.hash);
        };
        document.addEventListener('click', onAnchor);

        // One animation frame for the whole page: Lenis first, then subscribers.
        let rafId = 0;
        let lastY = window.scrollY;
        const raf = (time: number) => {
            lenis?.raf(time);
            const v = values.current;
            v.time = time;
            v.scrollY = window.scrollY;
            v.scrollVelocity = lenis ? lenis.velocity : v.scrollY - lastY;
            v.scrollProgress = lenis ? lenis.progress : 0;
            lastY = v.scrollY;
            subs.current.forEach((fn) => fn(time));
            rafId = requestAnimationFrame(raf);
        };
        rafId = requestAnimationFrame(raf);

        return () => {
            cancelAnimationFrame(rafId);
            document.removeEventListener('click', onAnchor);
            lenis?.destroy();
            delete (window as unknown as { __lenis?: Lenis }).__lenis;
        };
    }, [subscribe]);

    return (
        <MotionContext.Provider value={{ state: values.current, subscribe }}>
            {children}
        </MotionContext.Provider>
    );
}
