import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Engineering Logs',
    description: 'Notes by Bharat Singh Parihar on AI agents, LLM systems, Go backends, federated learning and Web3.',
    alternates: { canonical: '/blog' },
    openGraph: { url: '/blog', title: 'Engineering Logs — Bharat Singh Parihar' },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return children;
}
