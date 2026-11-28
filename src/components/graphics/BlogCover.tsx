/**
 * Generated cover art for a post: a small signal graph drawn from the post's
 * slug (deterministic, so server and client agree), in the same hairline style
 * as the project architecture diagrams. Inline SVG: no network request, no
 * decode, crisp at any size, and no stock photography.
 */

function seeded(str: string) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
    return () => {
        h += 0x6d2b79f5;
        let t = h;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

const ACCENTS: Record<string, string> = {
    'AI Security': '#E61E32',
    'System Architecture': '#06B6D4',
    'Performance': '#E61E32',
    'GenAI': '#E61E32',
    'Web3': '#7C3AED',
    'Engineering': '#06B6D4',
};
export const categoryAccent = (category: string) => ACCENTS[category] ?? '#E61E32';

const W = 320;
const H = 180;

export function BlogCover({ slug, accent, index, label }: { slug: string; accent: string; index: number; label: string }) {
    const rnd = seeded(slug);
    // Nodes on a loose 6x3 lattice with jitter, left to right like a pipeline.
    const nodes = Array.from({ length: 9 }, (_, i) => {
        const col = i % 5;
        const row = Math.floor(rnd() * 3);
        return { x: 34 + col * 62 + (rnd() - 0.5) * 18, y: 42 + row * 46 + (rnd() - 0.5) * 14 };
    }).sort((a, b) => a.x - b.x);
    const edges: [number, number][] = [];
    for (let i = 0; i < nodes.length - 1; i++) {
        edges.push([i, i + 1]);
        if (rnd() > 0.55 && i + 2 < nodes.length) edges.push([i, i + 2]);
    }
    const hot = 2 + Math.floor(rnd() * (nodes.length - 4));

    // The glow and the numeral are plain CSS/HTML rather than an SVG gradient and
    // SVG text: those two made Chrome compile new GPU shaders the first time a
    // cover scrolled into view, a ~200 ms hitch. Lines and rects are already warm
    // from the architecture diagrams.
    return (
        <div className="absolute inset-0 bg-[#0a0a0a]" role="img" aria-label={`Cover for ${label}`}>
            <div
                className="absolute inset-0"
                style={{ background: `radial-gradient(circle at ${(nodes[hot].x / W) * 100}% ${(nodes[hot].y / H) * 100}%, ${accent}47 0%, ${accent}00 38%)` }}
            />
            <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 w-full h-full" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
                {Array.from({ length: 11 }, (_, i) => (
                    <line key={`v${i}`} x1={i * 32} y1={0} x2={i * 32} y2={H} stroke="#fff" strokeOpacity={0.035} strokeWidth={0.5} />
                ))}
                {Array.from({ length: 6 }, (_, i) => (
                    <line key={`h${i}`} x1={0} y1={i * 36} x2={W} y2={i * 36} stroke="#fff" strokeOpacity={0.035} strokeWidth={0.5} />
                ))}
                {edges.map(([a, b], i) => {
                    const n1 = nodes[a], n2 = nodes[b];
                    const mx = (n1.x + n2.x) / 2;
                    const lit = a === hot || b === hot;
                    return (
                        <path
                            key={i}
                            d={`M${n1.x},${n1.y} C${mx},${n1.y} ${mx},${n2.y} ${n2.x},${n2.y}`}
                            fill="none"
                            stroke={lit ? accent : '#fff'}
                            strokeOpacity={lit ? 0.7 : 0.18}
                            strokeWidth={lit ? 1 : 0.75}
                        />
                    );
                })}
                {nodes.map((n, i) => (
                    <rect
                        key={i}
                        x={n.x - (i === hot ? 9 : 5)}
                        y={n.y - (i === hot ? 6 : 3.5)}
                        width={i === hot ? 18 : 10}
                        height={i === hot ? 12 : 7}
                        rx={1.5}
                        fill={i === hot ? accent : '#111'}
                        stroke={i === hot ? accent : '#fff'}
                        strokeOpacity={i === hot ? 1 : 0.3}
                        strokeWidth={0.6}
                    />
                ))}
            </svg>
            <span aria-hidden="true" className="absolute right-[4%] bottom-[2%] font-display font-extrabold leading-none text-white/[0.08] text-[clamp(2.5rem,5vw,4.5rem)] tracking-tight select-none">
                {String(index + 1).padStart(2, '0')}
            </span>
        </div>
    );
}
