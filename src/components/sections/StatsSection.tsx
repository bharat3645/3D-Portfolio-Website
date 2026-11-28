'use client';

import { useRef, useEffect } from 'react';
import { rv } from '@/components/ui/TextReveal';

const stats = [
    { value: 65,  prefix: '',  suffix: '%', label: 'AI inference cost cut, model routing' },
    { value: 1,   prefix: '<', suffix: '%', label: 'False positives, zero-trust agent' },
    { value: 4,   prefix: '',  suffix: '',  label: 'Peer-reviewed papers, incl. Springer Q1' },
    { value: 9,   prefix: '',  suffix: '',  label: 'Open-source AI security tools' },
];

// easeOutExpo — fast launch, long graceful settle. Reads premium vs a linear tick.
const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

function Counter({ value, prefix = '', suffix, delay = 0 }: { value: number; prefix?: string; suffix: string; delay?: number }) {
    // The server HTML (and no-JS readers) show the final value. On first sight the
    // digits count up, written straight to the text node (no React re-render per frame).
    const numRef = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const el = numRef.current;
        if (!el || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
        let raf = 0;
        let timer: ReturnType<typeof setTimeout> | undefined;
        const io = new IntersectionObserver(([e]) => {
            if (!e.isIntersecting) return;
            io.disconnect();
            el.textContent = '0';
            timer = setTimeout(() => {
                let start = 0;
                const tick = (ts: number) => {
                    if (!start) start = ts;
                    const t = Math.min((ts - start) / 1400, 1);
                    el.textContent = String(Math.round(value * easeOutExpo(t)));
                    if (t < 1) raf = requestAnimationFrame(tick);
                };
                raf = requestAnimationFrame(tick);
            }, delay * 1000);
        }, { rootMargin: '0px 0px -15% 0px' });
        io.observe(el);
        return () => { io.disconnect(); cancelAnimationFrame(raf); clearTimeout(timer); };
    }, [value, delay]);

    return (
        <span className="stats-number tabular-nums">
            {prefix}<span ref={numRef}>{value}</span><span className="stats-suffix">{suffix}</span>
        </span>
    );
}

export function StatsSection() {
    return (
        <section className="stats-section" aria-label="Impact statistics">
            <div className="stats-inner">
                {stats.map((stat, i) => (
                    <div key={stat.label} className="stats-item rv" style={rv(i)}>
                        <Counter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} delay={i * 0.08} />
                        <span className="stats-label">{stat.label}</span>
                    </div>
                ))}
            </div>
        </section>
    );
}
