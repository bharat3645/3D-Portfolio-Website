'use client';

import { motion } from 'framer-motion';
import { portfolioData } from '@/data/portfolioData';
import { SectionHeading } from '@/components/ui/TextReveal';

const EASE = [0.16, 1, 0.3, 1] as const;
const SELF = 'B. S. Parihar';
const { research, patent, personal } = portfolioData;

export function ResearchSection() {
    return (
        <section id="research" className="py-20 px-6 md:px-12 w-full max-w-6xl mx-auto relative" aria-labelledby="research-heading">
            <SectionHeading
                label="Research"
                heading="Questions I work on"
                subtext="Where my engineering and my research meet: making AI systems that act on the world safe to trust."
            />

            <p className="mb-14 text-sm text-white/70 border-l border-[#E61E32] pl-4">
                <time dateTime="2026-11">{personal.update.date}</time>: {personal.update.text}
            </p>

            <h3 id="research-heading" className="sr-only">Research interests</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-20">
                {research.interests.map((r, i) => (
                    <motion.div
                        key={r.title}
                        initial={{ y: 20 }}
                        whileInView={{ y: 0 }}
                        viewport={{ once: true, margin: '-60px' }}
                        transition={{ duration: 0.8, delay: i * 0.08, ease: EASE }}
                    >
                        <p className="text-[#E61E32] text-sm mb-3 tabular-nums">0{i + 1}</p>
                        <h4 className="font-display text-xl font-bold text-white mb-3 [text-wrap:balance]">{r.title}</h4>
                        <p className="text-neutral-400 leading-relaxed">{r.text}</p>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] gap-14">
                <div>
                    <h3 className="font-display text-2xl font-bold text-white mb-8">Publications</h3>
                    <ol className="space-y-8">
                        {research.citations.map((c) => (
                            <li key={c.doi} className="text-neutral-300 leading-relaxed">
                                <span>
                                    {c.authors.map((a, i) => (
                                        <span key={a}>
                                            {a === SELF ? <strong className="text-white">{a}</strong> : a}
                                            {i < c.authors.length - 1 ? ', ' : '. '}
                                        </span>
                                    ))}
                                </span>
                                <span className="text-white">&ldquo;{c.title}.&rdquo;</span>{' '}
                                <span className="text-neutral-400">{c.venue}, {c.year}.</span>{' '}
                                <a
                                    href={`https://doi.org/${c.doi}`}
                                    target="_blank"
                                    rel="noopener"
                                    className="text-[#ff5c6c] hover:text-white underline underline-offset-4 decoration-white/20 break-all"
                                >
                                    doi:{c.doi}
                                </a>
                            </li>
                        ))}
                        {research.alsoPublished.map((p) => (
                            <li key={p} className="text-neutral-400">{p}</li>
                        ))}
                    </ol>
                    <a
                        href={personal.scholar}
                        target="_blank"
                        rel="noopener"
                        className="inline-block mt-8 text-sm text-white/80 hover:text-white underline underline-offset-4 decoration-[#E61E32]"
                    >
                        Google Scholar profile
                    </a>
                </div>

                <aside className="border border-white/[0.08] p-7 self-start">
                    <h3 className="font-display text-lg font-bold text-white mb-4">Patent</h3>
                    <p className="text-neutral-300 leading-relaxed mb-4">{patent.title}</p>
                    <dl className="text-sm text-neutral-400 space-y-1">
                        <div><dt className="inline">Application </dt><dd className="inline text-white tabular-nums">{patent.number}</dd></div>
                        <div><dt className="inline">Role </dt><dd className="inline text-white">{patent.role}</dd></div>
                        <div><dt className="inline">Filed </dt><dd className="inline text-white">18 March 2026</dd></div>
                        <div><dt className="inline">Published </dt><dd className="inline text-white">15 May 2026</dd></div>
                    </dl>
                </aside>
            </div>
        </section>
    );
}
