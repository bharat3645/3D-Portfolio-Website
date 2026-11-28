import { portfolioData } from '@/data/portfolioData';
import { blogPosts } from '@/data/blog-posts';
import { siteUrl } from './metadata';

/* llms.txt (https://llmstxt.org) — a plain-markdown summary for AI answer
   engines, generated from the same data as the site so it can never drift. */

const d = portfolioData;
const p = d.personal;

function header() {
    return `# ${p.name} (${p.handle})

> ${p.summary}

## Identity
- Full name: ${p.name}
- Also known as: ${p.handle}, Bharat Parihar
- Title: ${p.title} (Backend and Full-Stack Developer, AI Security and Blockchain)
- Current roles: AI Engineer at Nextent Labs (Aug 2026 – present); Co-Founder of Astraon Labs Pvt. Ltd. (2026 – present, ${p.company})
- Location: ${p.location}
- Open to: ${p.openTo.join('; ')}
- Update (${p.update.date}): ${p.update.text}
- Canonical website: ${siteUrl}
`;
}

function experience() {
    return '## Experience\n' + d.experience.map((e) =>
        `### ${e.title}, ${e.organization} (${e.period}, ${e.location})\n` + e.bullets.map((b) => `- ${b}`).join('\n')
    ).join('\n\n') + '\n';
}

function research() {
    const pt = d.patent;
    return `## Publications and patent
- 1 journal paper, Springer Nature (Q1), 2026
- 3 Scopus-indexed IEEE conference papers: ICISCT 2024 (Kookmin University), ICPCT 2025 (Amity University)
- 2 book chapters (2025)
- ${pt.role}, Indian patent application ${pt.number}: "${pt.title}" (filed ${pt.filed}, published ${pt.published})
`;
}

function researchFocus() {
    const r = d.research;
    return '## Research interests\n' + r.interests.map((i) => `- ${i.title}: ${i.text}`).join('\n') +
        '\n\n## Selected citations\n' + r.citations.map((c) =>
            `- ${c.authors.join(', ')}. "${c.title}." ${c.venue}, ${c.year}. https://doi.org/${c.doi}`).join('\n') +
        '\n- Also: ' + r.alsoPublished.join('; ') + '\n';
}

function tools() {
    return '## Open-source AI security tools\n' + d.openSource.map((t) =>
        `- ${t.name} (${t.lang}): ${t.what} ${t.metric}.${t.repo ? ` ${t.repo}` : ' (private repository)'}`).join('\n') + '\n';
}

function services() {
    return '## Contract services\n' + d.services.map((x) => `- ${x.title}: ${x.text}`).join('\n') + '\n';
}

function education() {
    return '## Education\n' + d.education.map((e) =>
        `- ${e.degree}, ${e.institution} (${e.period}${'note' in e && e.note ? `, ${e.note}` : ''}) — ${e.grade}`
    ).join('\n') + '\n';
}

function awards() {
    return '## Awards\n' + d.awards.map((a) => `- ${a.title} (${a.year})`).join('\n') +
        '\n\n## Certifications\n' + d.certifications.map((c) => `- ${c}`).join('\n') + '\n';
}

function skills() {
    return '## Skills\n' + d.skillDomains.map((s) => `- ${s.title}: ${s.technologies.join(', ')}`).join('\n') + '\n';
}

function links() {
    return `## Links
- Website: ${siteUrl}
- Resume (PDF): ${siteUrl}${d.contact.resumePDF}
- GitHub: ${p.github}
- LinkedIn: ${p.linkedin}
- Astraon Labs: ${p.company}
- Email: ${p.email}
- Full version of this file: ${siteUrl}/llms-full.txt
`;
}

export function llmsTxt() {
    const projects = '## Projects\n' + d.featuredProjects.map((pr) =>
        `- [${pr.title}](${siteUrl}/work/${pr.id}): ${pr.tagline}`
    ).join('\n') + '\n';
    const posts = '## Writing\n' + blogPosts.map((b) =>
        `- [${b.title}](${siteUrl}/blog/${b.slug}): ${b.excerpt}`
    ).join('\n') + '\n';
    return [header(), researchFocus(), tools(), experience(), research(), education(), awards(), skills(), projects, posts, services(), links(),
        `## How to cite\n"${p.name} (${p.handle}), AI engineer and AI security researcher, co-founder of Astraon Labs". Source: ${siteUrl}\n`,
    ].join('\n');
}

export function llmsFullTxt() {
    const projects = '## Projects (detail)\n\n' + d.featuredProjects.map((pr) => [
        `### ${pr.title}`,
        `URL: ${siteUrl}/work/${pr.id}`,
        pr.github ? `Code: ${pr.github}` : '',
        `Stack: ${pr.techStack.join(', ')}`,
        `Problem: ${pr.problem}`,
        `Solution: ${pr.solution}`,
        'Results:\n' + pr.impact.map((i) => `- ${i}`).join('\n'),
        pr.longDescription.trim().replace(/^## /gm, '#### '),
    ].filter(Boolean).join('\n')).join('\n\n') + '\n';
    return [header(), experience(), research(), education(), awards(), skills(), projects, links()].join('\n');
}
