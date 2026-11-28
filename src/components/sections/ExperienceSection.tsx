'use client';

import { motion } from 'framer-motion';
import { SectionWrapper } from '@/components/hoc';
import { fadeIn } from '@/core/animation';
import { portfolioData } from '@/data/portfolioData';

function Experience() {
    return (
        <div className="py-12 w-full">
            <motion.div variants={fadeIn("down", "tween", 0.1, 1)} className="mb-16">
                <p className="font-mono text-xs text-white/50 tracking-widest uppercase mb-4">
                    Professional History
                </p>
                <h2 className="font-display text-4xl md:text-5xl font-bold text-text-primary max-w-2xl">
                    Engineering Experience
                </h2>
            </motion.div>

            <div className="space-y-16 ml-3 md:ml-0 pl-8 md:pl-0">

                {/* Resume roles (source of truth: portfolioData.experience) */}
                {portfolioData.experience.slice(2).map((job, i) => (
                    <ExperienceItem
                        key={job.organization}
                        role={job.title}
                        org={job.organization}
                        date={job.period.replace(' - ', ' – ')}
                        type={job.location}
                        bullets={job.bullets}
                        index={i}
                    />
                ))}

                {/* Earlier, shorter roles not on the one-page resume */}
                <ExperienceItem
                    role="Student Representative"
                    org="Perplexity AI"
                    date="Oct 2025 – Nov 2025"
                    type="Remote"
                    bullets={[
                        "Student Partner promoting AI-powered research tools and running campus engagement.",
                    ]}
                    index={2}
                />
                <ExperienceItem
                    role="Student Intern"
                    org="Avabodh Foundation"
                    date="Jul 2024 – Oct 2024"
                    type="On-site"
                    bullets={[
                        "Survey research, community data collection and reporting for CSR programs.",
                    ]}
                    index={3}
                />
            </div>
        </div>
    );
}

const ExperienceItem = ({ role, org, date, type, bullets, index }: { role: string, org: string, date: string, type: string, bullets: string[], index: number }) => (
    <motion.div
        variants={fadeIn("up", "spring", index * 0.2, 0.75)}
        className="relative group"
    >
        {/* Timeline Dot */}
        <div className="absolute -left-[37px] md:-left-4 top-2 w-3 h-3 rounded-full bg-bg-void group-hover:bg-accent-primary transition-colors duration-300" />{/* Removed border for seamless look */}

        <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-4 mb-3">
            <h3 className="font-display text-xl font-bold text-text-primary group-hover:text-accent-primary transition-colors">
                {role}
            </h3>
            <span className="hidden md:inline text-text-muted">·</span>
            <span className="font-mono text-sm text-text-secondary">{org}</span>
        </div>

        <div className="flex items-center gap-4 text-xs font-mono text-text-muted mb-6 uppercase tracking-widest">
            <span>{date}</span>
            <span className="w-1 h-1 rounded-full bg-white/20" />
            <span>{type}</span>
        </div>

        <ul className="space-y-2 max-w-2xl">
            {bullets.map((txt, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-text-secondary leading-relaxed">
                    <span className="w-1.5 h-1.5 bg-white/10 rounded-full mt-1.5 flex-shrink-0" />
                    {txt}
                </li>
            ))}
        </ul>
    </motion.div>
);

export const ExperienceSection = SectionWrapper(Experience, "experience");
