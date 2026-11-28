import { MetadataRoute } from 'next';
import { siteUrl } from './metadata';

// Search and AI answer-engine crawlers, named explicitly so the intent is
// unambiguous even for bots that treat a bare wildcard conservatively.
const AI_AND_SEARCH_BOTS = [
    'Googlebot', 'Google-Extended', 'Bingbot', 'DuckDuckBot', 'Applebot', 'Applebot-Extended',
    'GPTBot', 'OAI-SearchBot', 'ChatGPT-User',
    'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'anthropic-ai',
    'PerplexityBot', 'Perplexity-User',
    'meta-externalagent', 'Amazonbot', 'DuckAssistBot', 'cohere-ai', 'MistralAI-User', 'YouBot', 'CCBot',
];

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            { userAgent: AI_AND_SEARCH_BOTS, allow: '/', disallow: '/api/' },
            { userAgent: '*', allow: '/', disallow: '/api/' },
        ],
        sitemap: `${siteUrl}/sitemap.xml`,
        host: new URL(siteUrl).host,
    };
}
