import type { CSSProperties, ElementType, ReactNode } from 'react';

/*
 * Scroll-linked reveals. The browser drives these from the scroll position on
 * the compositor (CSS `animation-timeline: view()`, see globals.css), so they
 * move in lockstep with the page, cost no JavaScript while scrolling, and can
 * never be caught half-drawn once an element is fully on screen. Browsers
 * without scroll-driven animations, and reduced-motion users, get static content.
 */

type Vars = CSSProperties & { '--i'?: number; '--rv-d'?: string };

/** Stagger index → style. */
export const rv = (i = 0, distance?: string): Vars => ({ '--i': i, ...(distance ? { '--rv-d': distance } : {}) });

export function Reveal({
    children, i = 0, as: Tag = 'div', className = '', distance,
}: { children: ReactNode; i?: number; as?: ElementType; className?: string; distance?: string }) {
    return <Tag className={`rv ${className}`} style={rv(i, distance)}>{children}</Tag>;
}

/** Kept for existing call sites: a block that rises into place. `delay` (s) maps to stagger steps. */
export function TextReveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string; duration?: number }) {
    return <div className={`rv ${className}`} style={rv(Math.round(delay * 5))}>{children}</div>;
}

/** Word-by-word rise. Words are plain inline-blocks (no clipping masks), so no frame ever shows cut-off text. */
export function WordReveal({
    text, className = '', wordClass = '', as: Tag = 'div', start = 0,
}: { text: string; className?: string; wordClass?: string; as?: ElementType; start?: number; delay?: number; stagger?: number }) {
    const words = text.split(' ');
    return (
        <Tag className={`flex flex-wrap ${className}`}>
            {words.map((word, i) => (
                <span
                    key={i}
                    className={`rv-w ${wordClass}`}
                    style={{ ...rv(start + i), paddingRight: i < words.length - 1 ? '0.24em' : undefined }}
                >
                    {word}
                </span>
            ))}
        </Tag>
    );
}

interface SectionHeadingProps {
    label: string;
    heading: string;
    subtext?: string;
    align?: 'left' | 'center';
    delay?: number;
}

export function SectionHeading({ label, heading, subtext, align = 'center' }: SectionHeadingProps) {
    const center = align === 'center';
    return (
        <div className={`mb-16 ${center ? 'text-center' : ''}`}>
            <p className="rv font-mono text-[10px] text-[#E61E32] tracking-[0.35em] uppercase mb-5">{label}</p>
            <WordReveal
                as="h2"
                text={heading}
                start={1}
                className={center ? 'justify-center' : ''}
                wordClass="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-neutral-500 tracking-tight pb-2"
            />
            {subtext && (
                <p className="rv mt-5 text-neutral-400 text-base md:text-lg font-light max-w-2xl mx-auto" style={rv(3)}>
                    {subtext}
                </p>
            )}
        </div>
    );
}
