'use client';

import { motion } from 'framer-motion';
import { portfolioData } from '@/data/portfolioData';
import { SectionHeading } from '@/components/ui/TextReveal';

const EASE = [0.16, 1, 0.3, 1] as const;

export function SecurityToolsSection() {
    return (
        <section id="security-tools" className="py-20 px-6 md:px-12 w-full max-w-7xl mx-auto relative">
            <SectionHeading
                label="Open source"
                heading="Security tools for AI agents"
                subtext="Small, dependency-light tools for the places agents get attacked: their inputs, their tools and their crypto. Every number is measured in the repository."
            />

            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.06] border border-white/[0.06]">
                {portfolioData.openSource.map((t, i) => (
                    <motion.li
                        key={t.name}
                        initial={{ y: 16 }}
                        whileInView={{ y: 0 }}
                        viewport={{ once: true, margin: '-40px' }}
                        transition={{ duration: 0.7, delay: (i % 3) * 0.06, ease: EASE }}
                        className="group relative bg-[#070707] p-7 flex flex-col min-w-0 hover:bg-[#0c0c0c] transition-colors duration-300"
                    >
                        <div className="flex items-baseline justify-between gap-4 mb-4">
                            <h3 className="font-mono text-lg text-white break-words min-w-0">{t.name}</h3>
                            <span className="text-xs text-neutral-400 shrink-0">{t.lang}</span>
                        </div>
                        <p className="text-neutral-400 leading-relaxed text-[0.95rem] mb-6">{t.what}</p>
                        <p className="mt-auto text-sm text-white border-l-2 border-[#E61E32] pl-3 mb-5">{t.metric}</p>
                        {t.repo ? (
                            <a
                                href={t.repo}
                                target="_blank"
                                rel="noopener"
                                className="text-sm text-white/70 hover:text-white underline underline-offset-4 decoration-white/20 after:absolute after:inset-0"
                                aria-label={`${t.name} on GitHub`}
                            >
                                View on GitHub
                            </a>
                        ) : (
                            <span className="text-sm text-neutral-400">Private repository</span>
                        )}
                    </motion.li>
                ))}
            </ul>
        </section>
    );
}
