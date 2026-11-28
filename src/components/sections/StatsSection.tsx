'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

const stats = [
    { value: 65,  prefix: '',  suffix: '%', label: 'AI inference cost cut, model routing' },
    { value: 1,   prefix: '<', suffix: '%', label: 'False positives, zero-trust agent' },
    { value: 4,   prefix: '',  suffix: '',  label: 'Peer-reviewed papers, incl. Springer Q1' },
    { value: 9,   prefix: '',  suffix: '',  label: 'Open-source AI security tools' },
];

const EASE = [0.16, 1, 0.3, 1] as const;
// easeOutExpo — fast launch, long graceful settle. Reads premium vs a linear tick.
const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

function Counter({ value, prefix = '', suffix, inView, delay = 0 }: { value: number; prefix?: string; suffix: string; inView: boolean; delay?: number }) {
    // Starts at the final value so the server HTML (and no-JS readers) show it.
    const [count, setCount] = useState(value);
    const rafRef = useRef(0);

    useEffect(() => {
        if (!inView) return;
        if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
        const duration = 1500;
        let startTs = 0;
        const tick = (ts: number) => {
            if (!startTs) startTs = ts;
            const t = Math.min((ts - startTs) / duration, 1);
            setCount(Math.round(value * easeOutExpo(t)));
            if (t < 1) rafRef.current = requestAnimationFrame(tick);
        };
        const id = setTimeout(() => { rafRef.current = requestAnimationFrame(tick); }, delay * 1000);
        return () => { cancelAnimationFrame(rafRef.current); clearTimeout(id); };
    }, [inView, value, delay]);

    return (
        <span className="stats-number tabular-nums">
            {prefix}{count}<span className="stats-suffix">{suffix}</span>
        </span>
    );
}

export function StatsSection() {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: '-100px' });

    return (
        <section ref={ref} className="stats-section" aria-label="Impact statistics">
            <div className="stats-inner">
                {stats.map((stat, i) => (
                    <motion.div
                        key={stat.label}
                        className="stats-item"
                        initial={{ opacity: 0, y: 28 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.7, delay: i * 0.1, ease: EASE }}
                    >
                        <Counter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} inView={inView} delay={i * 0.1} />
                        <span className="stats-label">{stat.label}</span>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
