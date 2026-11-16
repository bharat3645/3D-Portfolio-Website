'use client';

import { motion } from 'framer-motion';
import { SectionWrapper } from '@/components/hoc';

function CurrentRole() {
    return (
        <div className="w-full py-12">{/* Removed bg-white/[0.01] for seamless experience */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">

                {/* Role & Org */}
                <div>
                    <h3 className="font-display text-xl md:text-2xl font-bold text-text-primary tracking-tight">
                        AI Engineer
                    </h3>
                    <div className="flex items-center gap-3 mt-2">
                        <span className="text-accent-primary font-mono text-sm tracking-wide">
                            Nextent Labs
                        </span>
                        <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
                        <span className="text-text-secondary font-mono text-xs">
                            Aug 2026 – Present
                        </span>
                    </div>
                </div>

                {/* Location */}
                <div className="hidden md:block text-right">
                    <p className="font-mono text-xs text-text-muted uppercase tracking-widest">
                        India
                    </p>
                </div>

            </div>

            {/* Responsibilities */}
            <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
                <div className="space-y-4">
                    <Bullet text="Building AI and geospatial systems for groundwater and environmental intelligence." />
                    <Bullet text="Telemetry validation for field sensor data before it reaches any model or report." />
                    <Bullet text="Time-series forecasting of groundwater levels." />
                </div>
                <div className="space-y-4">
                    <Bullet text="Spatial analysis feeding HydroGeoSenZ, the company platform for government water departments and research institutions." />
                    <Bullet text="Previously: Web Development Associate at R&R Consulting, New Delhi (Dec 2025 – Jul 2026), on the ARC-Hawk data discovery product." />
                    <Bullet text="Also co-founder and CTO of a clinical-AI startup, currently in stealth." />
                </div>
            </div>

            {/* Tags */}
            <div className="mt-8 pt-6 flex flex-wrap gap-3">
                {['Geospatial AI', 'Time-Series Forecasting', 'Telemetry Validation', 'Backend Engineering', 'Go · Python'].map((tag) => (
                    <span key={tag} className="px-3 py-1 bg-white/5 rounded-full text-xs text-text-secondary font-mono">
                        {tag}
                    </span>
                ))}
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
