import type { ReactNode } from 'react';

/**
 * Small markdown renderer for the site's own content (case studies, posts).
 * Handles ## / ### headings, - and 1. lists, ``` code fences, paragraphs, and
 * inline **bold**, *italic*, `code` and [links](url). Server-rendered.
 */

const INLINE = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\)|\*[^*\s][^*]*\*)/g;

export function inline(text: string, key: string): ReactNode[] {
    return text.split(INLINE).filter(Boolean).map((part, i) => {
        const k = `${key}-${i}`;
        if (part.startsWith('**')) return <strong key={k} className="text-white font-semibold">{part.slice(2, -2)}</strong>;
        if (part.startsWith('`')) return <code key={k} className="font-mono text-[0.9em] text-white/90 bg-white/[0.06] px-1 rounded-sm">{part.slice(1, -1)}</code>;
        const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
        if (link) {
            const external = /^https?:/.test(link[2]);
            return (
                <a key={k} href={link[2]} {...(external ? { target: '_blank', rel: 'noopener' } : {})}
                    className="text-white underline underline-offset-4 decoration-[#E61E32]/60 hover:decoration-[#E61E32]">
                    {link[1]}
                </a>
            );
        }
        if (part.startsWith('*') && part.endsWith('*') && part.length > 2) return <em key={k}>{part.slice(1, -1)}</em>;
        return part;
    });
}

export function renderMarkdown(md: string, headingFont = 'font-oswald'): ReactNode[] {
    const out: ReactNode[] = [];
    let list: { ordered: boolean; items: string[] } | null = null;
    let fence: string[] | null = null;

    const flush = () => {
        if (!list) return;
        const { ordered, items } = list;
        const Tag = ordered ? 'ol' : 'ul';
        const k = out.length;
        out.push(
            <Tag key={`l${k}`} className={`${ordered ? 'list-decimal' : 'list-disc'} pl-6 mb-6 space-y-2 text-muted-foreground marker:text-white/40`}>
                {items.map((it, i) => <li key={i}>{inline(it, `li${k}-${i}`)}</li>)}
            </Tag>,
        );
        list = null;
    };

    md.split('\n').forEach((raw, i) => {
        const line = raw.trim();
        if (line.startsWith('```')) {
            if (fence) {
                out.push(
                    <pre key={`f${i}`} className="mb-6 overflow-x-auto rounded-sm border border-white/[0.08] bg-white/[0.03] p-4 text-sm leading-relaxed">
                        <code className="font-mono text-white/85">{fence.join('\n')}</code>
                    </pre>,
                );
                fence = null;
            } else {
                flush();
                fence = [];
            }
            return;
        }
        if (fence) { fence.push(raw.replace(/^ {4}/, '')); return; }

        const ul = line.match(/^[-*] (.*)/);
        const ol = line.match(/^\d+\.\s+(.*)/);
        if (ul || ol) {
            const ordered = !!ol;
            if (!list || list.ordered !== ordered) { flush(); list = { ordered, items: [] }; }
            list.items.push((ul ?? ol)![1]);
            return;
        }
        flush();
        if (!line || line === '---') return;
        if (line.startsWith('### ')) out.push(<h3 key={i} className="text-xl font-bold mt-8 mb-3 text-white">{inline(line.slice(4), `h${i}`)}</h3>);
        else if (line.startsWith('## ') || line.startsWith('# ')) out.push(<h2 key={i} className={`text-2xl font-bold mt-10 mb-4 text-white ${headingFont}`}>{inline(line.replace(/^#+ /, ''), `h${i}`)}</h2>);
        else out.push(<p key={i} className="text-muted-foreground mb-5 leading-relaxed [text-wrap:pretty]">{inline(line, `p${i}`)}</p>);
    });
    flush();
    return out;
}
