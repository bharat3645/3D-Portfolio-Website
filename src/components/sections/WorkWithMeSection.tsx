'use client';

import { motion } from 'framer-motion';
import { portfolioData } from '@/data/portfolioData';
import { SectionHeading } from '@/components/ui/TextReveal';

const EASE = [0.16, 1, 0.3, 1] as const;
const { personal, contact, services, research } = portfolioData;

const mail = (subject: string) => `mailto:${personal.email}?subject=${encodeURIComponent(subject)}`;

const paths = [
    {
        who: 'Professors',
        title: 'A PhD student who already ships',
        body: `Applying for funded PhD positions for Fall 2027. ${research.interests.map((r) => r.title).join('; ')}.`,
        points: ['Peer-reviewed papers and a patent application', 'Nine open-source security tools with measured results', 'A year of production AI engineering'],
        links: [
            { label: 'Email me about a position', href: mail('PhD position, Fall 2027') },
            { label: 'Download CV', href: contact.resumePDF, download: true },
            { label: 'Google Scholar', href: personal.scholar, external: true },
        ],
    },
    {
        who: 'Hiring teams',
        title: 'An AI engineer for your team',
        body: 'Onsite in India, remote, or abroad with visa sponsorship. LLM and agent systems, Go and Python backends, React front ends.',
        points: ['Cut AI inference cost 58 to 65% with model routing', 'Under 1% false positives in a zero-trust agent', 'Worked on a 29-service Go backend on Temporal'],
        links: [
            { label: 'Email me about a role', href: mail('Role at your company') },
            { label: 'Download résumé', href: contact.resumePDF, download: true },
            { label: 'LinkedIn', href: personal.linkedin, external: true },
        ],
    },
    {
        who: 'Clients',
        title: 'Contract work, end to end',
        body: 'Scoped, built and handed over with the tests and docs your team needs to own it.',
        points: services.map((s) => s.title),
        links: [
            { label: 'Start a project', href: mail('Project enquiry') },
            { label: 'GitHub', href: personal.github, external: true },
        ],
    },
];

export function WorkWithMeSection() {
    return (
        <section id="work-with-me" className="py-20 px-6 md:px-12 w-full max-w-7xl mx-auto relative">
            <SectionHeading
                label="Work with me"
                heading="Three ways to work together"
                subtext="Research, a role or a contract. The same work backs all three."
            />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {paths.map((p, i) => (
                    <motion.article
                        key={p.who}
                        initial={{ y: 24 }}
                        whileInView={{ y: 0 }}
                        viewport={{ once: true, margin: '-60px' }}
                        transition={{ duration: 0.8, delay: i * 0.08, ease: EASE }}
                        className="border border-white/[0.08] p-8 flex flex-col min-w-0 hover:border-[#E61E32]/40 transition-colors duration-300"
                    >
                        <p className="text-sm text-[#ff5c6c] mb-3">For {p.who.toLowerCase()}</p>
                        <h3 className="font-display text-2xl font-bold text-white mb-4 [text-wrap:balance]">{p.title}</h3>
                        <p className="text-neutral-400 leading-relaxed mb-6">{p.body}</p>
                        <ul className="space-y-2 mb-8 text-neutral-300 text-[0.95rem]">
                            {p.points.map((pt) => (
                                <li key={pt} className="pl-4 relative before:absolute before:left-0 before:top-[0.7em] before:w-1.5 before:h-px before:bg-[#E61E32]">{pt}</li>
                            ))}
                        </ul>
                        <div className="mt-auto flex flex-col gap-3">
                            {p.links.map((l, j) => (
                                <a
                                    key={l.label}
                                    href={l.href}
                                    {...('external' in l && l.external ? { target: '_blank', rel: 'noopener' } : {})}
                                    {...('download' in l && l.download ? { download: true } : {})}
                                    className={j === 0
                                        ? 'block text-center px-5 py-3 bg-white text-black font-medium hover:bg-[#E61E32] hover:text-white transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E61E32]'
                                        : 'text-sm text-white/70 hover:text-white underline underline-offset-4 decoration-white/20'}
                                >
                                    {l.label}
                                </a>
                            ))}
                        </div>
                    </motion.article>
                ))}
            </div>
        </section>
    );
}
