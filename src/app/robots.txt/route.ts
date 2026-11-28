import { siteUrl } from '../metadata';

// Hand-written robots.txt so each group can carry a Content-Signal line
// (Next's MetadataRoute.Robots has no field for it). Policy chosen by the owner:
// search, AI answers and AI training all allowed.
export const dynamic = 'force-static';

const BOTS = [
    'Googlebot', 'Google-Extended', 'Bingbot', 'DuckDuckBot', 'Applebot', 'Applebot-Extended',
    'GPTBot', 'OAI-SearchBot', 'ChatGPT-User',
    'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'anthropic-ai',
    'PerplexityBot', 'Perplexity-User',
    'meta-externalagent', 'Amazonbot', 'DuckAssistBot', 'cohere-ai', 'MistralAI-User', 'YouBot', 'CCBot',
];
const SIGNAL = 'Content-Signal: search=yes, ai-input=yes, ai-train=yes';

export function GET() {
    const body = [
        ...BOTS.map((b) => `User-agent: ${b}`),
        SIGNAL,
        'Allow: /',
        'Disallow: /api/',
        '',
        'User-agent: *',
        SIGNAL,
        'Allow: /',
        'Disallow: /api/',
        '',
        `Host: ${new URL(siteUrl).host}`,
        `Sitemap: ${siteUrl}/sitemap.xml`,
        '',
    ].join('\n');
    return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
