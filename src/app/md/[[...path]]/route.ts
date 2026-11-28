import { portfolioData } from '@/data/portfolioData';
import { blogPosts } from '@/data/blog-posts';
import { llmsFullTxt } from '../../llms-content';
import { siteUrl } from '../../metadata';

// Markdown twin of each HTML page, for AI agents. Reached through
// next.config rewrites: /index.md, /work/<id>.md, /blog/<slug>.md, or any page
// requested with `Accept: text/markdown`.
export const dynamic = 'force-static';

export function generateStaticParams() {
    return [
        { path: [] },
        ...portfolioData.featuredProjects.map((p) => ({ path: ['work', p.id] })),
        ...blogPosts.map((b) => ({ path: ['blog', b.slug] })),
    ];
}

function md(body: string, canonical: string) {
    return new Response(body.trim() + '\n', {
        headers: {
            'Content-Type': 'text/markdown; charset=utf-8',
            'Link': `<${canonical}>; rel="canonical"`,
            'Vary': 'Accept',
        },
    });
}

export function GET(_req: Request, { params }: { params: { path?: string[] } }) {
    const [section, id] = params.path ?? [];

    if (!section) return md(llmsFullTxt(), `${siteUrl}/`);

    if (section === 'work') {
        const p = portfolioData.featuredProjects.find((x) => x.id === id);
        if (!p) return new Response('Not found', { status: 404 });
        return md([
            `# ${p.title}`,
            `> ${p.tagline}`,
            `By ${portfolioData.personal.name} · ${p.period}${p.github ? ` · Code: ${p.github}` : ''}`,
            `## Problem\n${p.problem}`,
            `## Solution\n${p.solution}`,
            `## Architecture\n${p.architecture.map((a) => `- ${a}`).join('\n')}`,
            `## Results\n${p.impact.map((a) => `- ${a}`).join('\n')}`,
            `## Stack\n${p.techStack.join(', ')}`,
            p.longDescription.trim(),
        ].join('\n\n'), `${siteUrl}/work/${p.id}`);
    }

    if (section === 'blog') {
        const b = blogPosts.find((x) => x.slug === id);
        if (!b) return new Response('Not found', { status: 404 });
        return md(`# ${b.title}\n\n> ${b.excerpt}\n\nBy ${portfolioData.personal.name} · ${b.date} · ${b.category}\n\n${b.content.trim()}`,
            `${siteUrl}/blog/${b.slug}`);
    }

    return new Response('Not found', { status: 404 });
}
