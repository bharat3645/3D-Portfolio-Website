'use client';

import { SectionWrapper } from '@/components/hoc';
import { portfolioData } from '@/data/portfolioData';

const [nextent, astraon] = portfolioData.experience;

function CurrentRole() {
    return (
        <div className="w-full py-12">
            <h2 className="font-mono text-xs text-white/60 tracking-widest uppercase mb-8">Now</h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
                <RoleBlock role={nextent} />
                <RoleBlock role={astraon} />
            </div>

            {/* Tags */}
            <div className="mt-10 pt-6 flex flex-wrap gap-3">
                {['AI Agents & MCP', 'Edge AI', 'Time-Series Forecasting', 'Geospatial Analytics', 'Go · Python · TypeScript', 'Healthcare Software'].map((tag) => (
                    <span key={tag} className="px-3 py-1 bg-white/5 rounded-full text-xs text-text-secondary font-mono">
                        {tag}
                    </span>
                ))}
            </div>
        </div>
    );
}

function RoleBlock({ role }: { role: (typeof portfolioData.experience)[number] }) {
    const org = 'url' in role && role.url
        ? <a href={role.url} target="_blank" rel="noopener" className="hover:underline">{role.organization}</a>
        : role.organization;
    return (
        <div>
            <h3 className="font-display text-xl md:text-2xl font-bold text-text-primary tracking-tight">
                {role.title}
            </h3>
            <div className="flex items-center gap-3 mt-2 flex-wrap">
                <span className="text-accent-primary font-mono text-sm tracking-wide">{org}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
                <span className="text-text-secondary font-mono text-xs">{role.period.replace(' - ', ' – ')}</span>
            </div>
            <div className="mt-6 space-y-4">
                {role.bullets.map((b) => <Bullet key={b} text={b} />)}
            </div>
        </div>
    );
}

const Bullet = ({ text }: { text: string }) => (
    <div className="flex items-start gap-3">
        <span className="text-accent-primary mt-1.5 text-[10px]">&gt;&gt;</span>
        <p className="text-sm text-text-secondary leading-relaxed max-w-xl">
            {text}
        </p>
    </div>
);

export const CurrentRoleSection = SectionWrapper(CurrentRole, "current-role");
