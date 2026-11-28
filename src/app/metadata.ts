import type { Metadata } from 'next';
import { portfolioData } from '@/data/portfolioData';

/* ============================================================================
   SINGLE SOURCE OF TRUTH
   NEXT_PUBLIC_SITE_URL overrides the canonical origin (e.g. for a staging
   domain). Metadata, canonical, OG, sitemap, robots, llms.txt and JSON-LD all
   read `siteUrl`, so there is exactly one place to change.
   ========================================================================== */
const CANONICAL_ORIGIN = 'https://bharat.astraonlabs.com';
// A *.vercel.app value is a leftover from before the custom domain and is
// ignored, so a stale env var can never point canonicals at the old host.
const envSiteUrl = process.env.NEXT_PUBLIC_SITE_URL;
const siteUrl = (envSiteUrl && !/\.vercel\.app\/?$/.test(envSiteUrl) ? envSiteUrl : CANONICAL_ORIGIN).replace(/\/$/, '');

const { personal } = portfolioData;
const fullName = personal.name;
const brand = personal.handle;
const role = personal.title;

const siteDescription =
    `AI engineer working on LLM agents, AI security and post-quantum cryptography. ` +
    `Springer Q1 and IEEE papers, an Indian patent application, open-source security tools.`;

const ogImage = `${siteUrl}/og-image.png`;
const headshot = `${siteUrl}/Photo.jpeg`;

/* Verified, owner-confirmed profiles only. */
const sameAs = [
    personal.github,
    personal.linkedin,
    'https://scholar.google.com/citations?user=UMDUEPgAAAAJ&hl=en',
    'https://medium.com/@bharat3645',
    'https://www.instagram.com/bh.arat_parihar/',
];

/* ============================================================================
   PAGE METADATA
   ========================================================================== */
export const metadata: Metadata = {
    metadataBase: new URL(siteUrl),
    title: {
        default: `${fullName} — AI Engineer and AI Security`,
        template: `%s | ${fullName}`,
    },
    description: siteDescription,
    applicationName: `${fullName} Portfolio`,
    keywords: [
        'Bharat Singh Parihar',
        'Bharat Parihar',
        '404ghost',
        'AI Engineer',
        'AI Engineer India',
        'AI Engineer Lucknow',
        'LLM Engineer',
        'AI Agents',
        'Model Context Protocol',
        'GraphRAG',
        'Go backend developer',
        'Temporal microservices',
        'AI security',
        'Nextent Labs',
        'Astraon Labs',
        'Astraon Labs co-founder',
        'Symbiosis Institute of Technology Nagpur',
    ],
    authors: [{ name: fullName, url: siteUrl }],
    creator: fullName,
    publisher: fullName,
    category: 'technology',
    alternates: {
        canonical: '/',
        types: { 'text/markdown': `${siteUrl}/index.md` },
    },

    openGraph: {
        type: 'profile',
        firstName: 'Bharat Singh',
        lastName: 'Parihar',
        username: brand,
        locale: 'en_IN',
        url: siteUrl,
        title: `${fullName} — ${role}`,
        description: siteDescription,
        siteName: fullName,
        images: [{ url: ogImage, width: 1200, height: 630, alt: `${fullName} — ${role}, co-founder of Astraon Labs` }],
    },

    twitter: {
        card: 'summary_large_image',
        title: `${fullName} — ${role}`,
        description: siteDescription,
        images: [ogImage],
    },

    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },

    icons: {
        icon: '/logo.jpg',
        apple: '/logo.jpg',
    },

    manifest: '/manifest.json',

    verification: {
        google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION || undefined,
        other: process.env.NEXT_PUBLIC_BING_VERIFICATION
            ? { 'msvalidate.01': process.env.NEXT_PUBLIC_BING_VERIFICATION }
            : undefined,
    },
};

/* ============================================================================
   JSON-LD STRUCTURED DATA
   One Person entity with a stable @id, referenced by every other node. This is
   what search and answer engines use to resolve "who is Bharat Singh Parihar".
   ========================================================================== */
const personId = `${siteUrl}/#person`;
const websiteId = `${siteUrl}/#website`;
const astraonId = 'https://astraonlabs.com/#organization';
const nextentId = `${siteUrl}/#nextent-labs`;

export const astraonOrgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': astraonId,
    name: 'Astraon Labs Pvt. Ltd.',
    alternateName: 'Astraon Labs',
    url: 'https://astraonlabs.com',
    description: 'Healthcare software company building products for clinics, hospitals and colleges: Mednova, InCube, Astraon Atlas and Vetflow.',
    founder: { '@id': personId },
    address: { '@type': 'PostalAddress', addressCountry: 'IN' },
};

export const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': personId,
    name: fullName,
    givenName: 'Bharat Singh',
    familyName: 'Parihar',
    alternateName: [brand, 'Bharat Parihar'],
    url: siteUrl,
    mainEntityOfPage: siteUrl,
    image: headshot,
    jobTitle: 'AI Engineer and AI security researcher',
    seeks: { '@type': 'Demand', description: 'Funded PhD positions in AI security (Fall 2027), full-time AI engineering roles and contract work' },
    description: personal.summary,
    email: `mailto:${personal.email}`,
    worksFor: [
        { '@type': 'Organization', '@id': nextentId, name: 'Nextent Labs' },
        { '@id': astraonId },
    ],
    founder: { '@id': astraonId },
    hasOccupation: [
        {
            '@type': 'Occupation',
            name: 'AI Engineer',
            occupationLocation: { '@type': 'Country', name: 'India' },
            skills: 'AI agents, Model Context Protocol, RAG, GraphRAG, LLM evaluation, Go, Python, Temporal, React',
        },
    ],
    alumniOf: [
        {
            '@type': 'CollegeOrUniversity',
            name: 'Symbiosis Institute of Technology, Nagpur',
            url: 'https://www.sitnagpur.siu.edu.in/',
        },
        { '@type': 'HighSchool', name: 'Kendriya Vidyalaya, Unnao' },
    ],
    hasCredential: [
        {
            '@type': 'EducationalOccupationalCredential',
            credentialCategory: 'degree',
            name: 'B.Tech. (Hons.) in Computer Science Engineering, Data Science',
            recognizedBy: { '@type': 'CollegeOrUniversity', name: 'Symbiosis International (Deemed University)' },
            dateCreated: '2026-06-03',
        },
        ...portfolioData.certifications.map((c) => ({
            '@type': 'EducationalOccupationalCredential',
            credentialCategory: 'certification',
            name: c,
        })),
    ],
    award: portfolioData.awards.map((a) => `${a.title} (${a.year})`),
    address: {
        '@type': 'PostalAddress',
        addressLocality: 'Lucknow',
        addressRegion: 'Uttar Pradesh',
        addressCountry: 'IN',
    },
    nationality: { '@type': 'Country', name: 'India' },
    knowsAbout: [
        'AI Agents',
        'Model Context Protocol',
        'Large Language Models',
        'LLM Evaluation',
        'Retrieval-Augmented Generation',
        'GraphRAG',
        'Machine Learning',
        'Computer Vision',
        'Time-Series Forecasting',
        'Geospatial Analytics',
        'Go',
        'Python',
        'Temporal',
        'Microservices',
        'AI Security',
        'Zero-Trust Architecture',
        'Blockchain / Web3',
    ],
    knowsLanguage: ['English', 'Hindi'],
    sameAs,
};

export const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': websiteId,
    url: siteUrl,
    name: fullName,
    alternateName: `${fullName} — ${brand}`,
    description: siteDescription,
    inLanguage: 'en',
    publisher: { '@id': personId },
    author: { '@id': personId },
};

export const profilePageSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${siteUrl}/#profilepage`,
    url: siteUrl,
    name: `${fullName} — ${role}`,
    dateModified: new Date().toISOString(),
    isPartOf: { '@id': websiteId },
    about: { '@id': personId },
    mainEntity: { '@id': personId },
    primaryImageOfPage: { '@type': 'ImageObject', url: ogImage, width: 1200, height: 630 },
};

const faq = (q: string, a: string) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
});

export const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
        faq('Who is Bharat Singh Parihar?',
            'Bharat Singh Parihar is an AI Engineer from Lucknow, India. He works at Nextent Labs and is a co-founder of ' +
            'Astraon Labs Pvt. Ltd., a healthcare software company. He builds LLM and agent systems, Go and Python backends, ' +
            'and React front ends. He is known online as 404ghost.'),
        faq('Where does Bharat Singh Parihar work?',
            'Since August 2026 he has been an AI Engineer at Nextent Labs, working on AI and backend systems for ' +
            'environmental field-sensor data. He also co-founded Astraon Labs in 2026. ' +
            'From December 2025 to July 2026 he was an AI/ML Developer at RnR Consulting Pvt. Ltd. in Delhi.'),
        faq('What is Astraon Labs?',
            'Astraon Labs Pvt. Ltd. is a registered healthcare software company co-founded by Bharat Singh Parihar. Its ' +
            'products are Mednova (doctor-facing medical AI, in development), InCube (ICU vital monitoring), Astraon Atlas ' +
            '(3D anatomy for colleges) and Vetflow (veterinary clinic software).'),
        faq('What are Bharat Singh Parihar\'s notable achievements?',
            'He cut AI inference cost by 58% on large tasks and 65% on small tasks with a 5-module model-routing harness, ' +
            'and held false positives under 1% across 13+ national and financial identifiers in a zero-trust endpoint agent ' +
            'written in Go. He won the GDSC Hackathon (2023) and placed 3rd at the BITS Pilani Web 3.0 Hackathon (2025) with GigX.'),
        faq('What does Bharat Singh Parihar research?',
            'Security for tool-using AI agents (least-privilege enforcement, prompt-injection defence and audit over MCP), ' +
            'machine learning on unreliable field-sensor telemetry, and applied post-quantum cryptography. He is applying ' +
            'for funded PhD positions in AI security for Fall 2027.'),
        faq('What open-source security tools has Bharat Singh Parihar built?',
            portfolioData.openSource.map((t) => `${t.name} (${t.lang}): ${t.what}`).join(' ')),
        faq('What has Bharat Singh Parihar published?',
            'One journal paper in a Springer Nature Q1 journal (2026), three Scopus-indexed IEEE conference papers ' +
            '(ICISCT 2024 and ICPCT 2025), two book chapters, and Indian patent application 202621033605 on groundwater ' +
            'level analysis and prediction using machine learning and time-series analysis, of which he is a co-inventor.'),
        faq('Where did Bharat Singh Parihar study?',
            'He holds a B.Tech. (Hons.) in Computer Science Engineering with Data Science from Symbiosis Institute of ' +
            'Technology, Nagpur (2022–2026, conferred 3 June 2026, CGPA 7.78/10).'),
        faq('Is Bharat Singh Parihar open to new roles?',
            'Yes. He is open to onsite roles in India, remote roles, and roles abroad with visa sponsorship. ' +
            `Contact: ${personal.email}.`),
    ],
};

export const portfolioSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `${fullName} — Featured Projects`,
    itemListElement: portfolioData.featuredProjects.map((project, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: `${siteUrl}/work/${project.id}`,
        name: project.title,
    })),
};

export function breadcrumbSchema(trail: { name: string; url: string }[]) {
    return {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: trail.map((t, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: t.name,
            item: t.url.startsWith('http') ? t.url : `${siteUrl}${t.url}`,
        })),
    };
}

export function articleSchema(post: {
    title: string;
    excerpt: string;
    slug: string;
    date: string;
    image: string;
    category?: string;
}) {
    return {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: post.title,
        description: post.excerpt,
        image: post.image.startsWith('http') ? post.image : `${siteUrl}${post.image}`,
        datePublished: new Date(post.date).toISOString(),
        dateModified: new Date(post.date).toISOString(),
        url: `${siteUrl}/blog/${post.slug}`,
        ...(post.category ? { articleSection: post.category } : {}),
        author: { '@id': personId },
        publisher: { '@id': personId },
        mainEntityOfPage: { '@type': 'WebPage', '@id': `${siteUrl}/blog/${post.slug}` },
        isPartOf: { '@id': websiteId },
    };
}

// Site-wide entity graph.
export const globalJsonLd = [structuredData, websiteSchema, astraonOrgSchema];

// Homepage-only nodes.
// One ScholarlyArticle per verified citation (DOI from Crossref).
export const scholarlyArticles = portfolioData.research.citations.map((c) => ({
    '@context': 'https://schema.org',
    '@type': 'ScholarlyArticle',
    headline: c.title,
    name: c.title,
    datePublished: String(c.year),
    isPartOf: { '@type': 'PublicationEvent', name: c.venue },
    sameAs: `https://doi.org/${c.doi}`,
    identifier: { '@type': 'PropertyValue', propertyID: 'DOI', value: c.doi },
    author: c.authors.map((a) => (a === 'B. S. Parihar' ? { '@id': personId } : { '@type': 'Person', name: a })),
}));

// Open-source security tools as SoftwareSourceCode.
export const toolsSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `${fullName}: open-source AI security tools`,
    itemListElement: portfolioData.openSource.map((t, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
            '@type': 'SoftwareSourceCode',
            name: t.name,
            description: `${t.what} ${t.metric}.`,
            programmingLanguage: t.lang,
            ...(t.repo ? { codeRepository: t.repo, url: t.repo } : {}),
            author: { '@id': personId },
        },
    })),
};

export const homeOnlyJsonLd = [profilePageSchema, faqSchema, portfolioSchema, toolsSchema, ...scholarlyArticles];

export { siteUrl, fullName, brand, role, siteDescription, personId };
