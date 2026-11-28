/**
 * ArchitectureDiagram — editorial flow diagram drawn from a project's own data.
 *
 * Follows diagram-design's rules: one accent node, hairline connectors, no
 * shadows, density around 4/10. Wide screens get a left-to-right flow; phones get
 * a top-to-bottom flow, so text never shrinks to fit. Pure SVG, server-rendered.
 */

type Node = { t: string; s?: string };
export type DiagramSpec = { columns: Node[][]; accent?: string };

const INK = 'var(--diagram-ink, rgba(255,255,255,0.92))';
const MUTED = 'var(--diagram-muted, rgba(255,255,255,0.6))';
const LINE = 'var(--diagram-line, rgba(255,255,255,0.28))';
const ACCENT = '#E61E32';

type Box = { x: number; y: number; w: number; h: number; node: Node };

function layout(columns: Node[][], vertical: boolean) {
    const nodeH = (n: Node) => (n.s ? 54 : 40);
    const boxes: Box[][] = [];

    if (!vertical) {
        const colW = 168, gapX = 44, gapY = 14;
        const heights = columns.map((c) => c.reduce((a, n) => a + nodeH(n), 0) + gapY * (c.length - 1));
        const H = Math.max(...heights);
        columns.forEach((col, i) => {
            let y = (H - heights[i]) / 2;
            boxes.push(col.map((node) => {
                const b = { x: i * (colW + gapX), y, w: colW, h: nodeH(node), node };
                y += b.h + gapY;
                return b;
            }));
        });
        return { boxes, W: columns.length * colW + (columns.length - 1) * gapX, H };
    }

    const W = 320, gapX = 10, gapY = 30;
    let y = 0;
    columns.forEach((row) => {
        const w = Math.min(200, (W - gapX * (row.length - 1)) / row.length);
        const total = w * row.length + gapX * (row.length - 1);
        const h = Math.max(...row.map(nodeH));
        let x = (W - total) / 2;
        boxes.push(row.map((node) => {
            const b = { x, y, w, h, node };
            x += w + gapX;
            return b;
        }));
        y += h + gapY;
    });
    return { boxes, W, H: y - gapY };
}

function Svg({ spec, vertical, label }: { spec: DiagramSpec; vertical: boolean; label: string }) {
    const { boxes, W, H } = layout(spec.columns, vertical);
    const pad = 6;
    const lines: string[] = [];
    for (let i = 0; i < boxes.length - 1; i++) {
        for (const a of boxes[i]) for (const b of boxes[i + 1]) {
            if (!vertical) {
                const x1 = a.x + a.w, y1 = a.y + a.h / 2, x2 = b.x - 4, y2 = b.y + b.h / 2, mx = (x1 + x2) / 2;
                lines.push(`M${x1} ${y1} C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}`);
            } else {
                const x1 = a.x + a.w / 2, y1 = a.y + a.h, x2 = b.x + b.w / 2, y2 = b.y - 4, my = (y1 + y2) / 2;
                lines.push(`M${x1} ${y1} C${x1} ${my} ${x2} ${my} ${x2} ${y2}`);
            }
        }
    }
    const fs = vertical ? 12 : 13;

    return (
        <svg
            viewBox={`${-pad} ${-pad} ${W + pad * 2} ${H + pad * 2}`}
            width="100%"
            role="img"
            aria-label={label}
            className="arch-diagram block h-auto"
            style={{ maxHeight: vertical ? undefined : 360 }}
        >
            <defs>
                <marker id={`ah-${vertical ? 'v' : 'h'}`} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M0 0 L8 4 L0 8 z" fill={LINE} />
                </marker>
            </defs>
            {lines.map((d, i) => (
                <path key={i} d={d} fill="none" stroke={LINE} strokeWidth={1} markerEnd={`url(#ah-${vertical ? 'v' : 'h'})`} className="arch-line" style={{ animationDelay: `${i * 60}ms` }} />
            ))}
            {boxes.flat().map((b, i) => {
                const hot = b.node.t === spec.accent;
                return (
                    <g key={i}>
                        <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={3}
                            fill={hot ? 'rgba(230,30,50,0.10)' : 'rgba(255,255,255,0.03)'}
                            stroke={hot ? ACCENT : 'rgba(255,255,255,0.18)'} strokeWidth={1} />
                        <text x={b.x + b.w / 2} y={b.y + (b.node.s ? 22 : b.h / 2 + 4.5)} textAnchor="middle"
                            fontSize={fs} fontWeight={600} fill={hot ? '#fff' : INK} fontFamily="var(--font-inter), system-ui, sans-serif">
                            {b.node.t}
                        </text>
                        {b.node.s && (
                            <text x={b.x + b.w / 2} y={b.y + 40} textAnchor="middle" fontSize={fs - 2.5}
                                fill={hot ? 'rgba(255,255,255,0.85)' : MUTED} fontFamily="var(--font-inter), system-ui, sans-serif">
                                {b.node.s}
                            </text>
                        )}
                    </g>
                );
            })}
        </svg>
    );
}

export function describeDiagram(spec: DiagramSpec) {
    return spec.columns
        .map((c) => c.map((n) => (n.s ? `${n.t} (${n.s})` : n.t)).join(' and '))
        .join(', then ');
}

export function ArchitectureDiagram({ spec, title, caption = true, compact = false }: { spec: DiagramSpec; title: string; caption?: boolean; compact?: boolean }) {
    const label = `${title} architecture: ${describeDiagram(spec)}.`;
    if (compact) {
        // Cards: the wide flow only, from tablet up; phones read the text instead.
        return <div className="hidden sm:block" aria-hidden="true"><Svg spec={spec} vertical={false} label={label} /></div>;
    }
    return (
        <figure className="w-full">
            <div className="hidden md:block"><Svg spec={spec} vertical={false} label={label} /></div>
            <div className="md:hidden mx-auto max-w-[360px]"><Svg spec={spec} vertical label={label} /></div>
            {caption && <figcaption className="sr-only">{label}</figcaption>}
        </figure>
    );
}
