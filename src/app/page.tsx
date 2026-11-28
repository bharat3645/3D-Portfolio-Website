'use client';

import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';

import { AmbientSystem } from '@/components/systems/AmbientSystem';
import { HeroSection } from '@/components/sections/HeroSection';
import { Preloader } from '@/components/systems/Preloader';
import { Vignette } from '@/components/graphics/Vignette';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { CustomCursor } from '@/components/systems/CustomCursor';
import { DotNav } from '@/components/systems/DotNav';
import { ScrollProgress } from '@/components/systems/ScrollProgress';
import { homeOnlyJsonLd } from '@/app/metadata';

// Every section is imported statically so its content is in the server HTML.
// Crawlers and AI fetchers that do not run JavaScript read the whole page;
// the animations still run on the client after hydration.
import { CurrentRoleSection } from '@/components/sections/CurrentRoleSection';
import { IdentitySection } from '@/components/sections/IdentitySection';
import { SkillDomains } from '@/components/sections/SkillDomains';
import { StatsSection } from '@/components/sections/StatsSection';
import { ExperienceSection } from '@/components/sections/ExperienceSection';
import { WorkSection } from '@/components/sections/WorkSection';
import { CredibilitySection } from '@/components/sections/CredibilitySection';
import { TechSection } from '@/components/sections/TechSection';
import { BlogPreviewSection } from '@/components/sections/BlogPreviewSection';
import { FinalCTA } from '@/components/sections/FinalCTA';
import { ResearchSection } from '@/components/sections/ResearchSection';
import { SecurityToolsSection } from '@/components/sections/SecurityToolsSection';
import { WorkWithMeSection } from '@/components/sections/WorkWithMeSection';

const BOOT_KEY = 'bsp-booted';

export default function Home() {
    // The preloader is an overlay above content that is already rendered. It runs
    // once per browser session, and never under reduced motion.
    const [showPreloader, setShowPreloader] = useState(true);
    const [ready, setReady] = useState(false);

    useEffect(() => {
        let seen = false;
        try { seen = sessionStorage.getItem(BOOT_KEY) === '1'; } catch { /* storage blocked */ }
        const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        if (seen || reduce) {
            setShowPreloader(false);
            setReady(true);
        }
    }, []);

    useEffect(() => {
        document.body.style.overflow = showPreloader ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [showPreloader]);

    const finishBoot = () => {
        try { sessionStorage.setItem(BOOT_KEY, '1'); } catch { /* storage blocked */ }
        setShowPreloader(false);
        setReady(true);
        window.scrollTo(0, 0);
    };

    return (
        <ErrorBoundary>
            {/* Homepage-only structured data — ProfilePage + FAQ + projects */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(homeOnlyJsonLd) }}
            />
            <CustomCursor />
            {ready && <ScrollProgress />}
            {ready && <DotNav />}

            <AnimatePresence mode="wait">
                {showPreloader && <Preloader onComplete={finishBoot} />}
            </AnimatePresence>

            <main
                id="main-content"
                tabIndex={-1}
                className="relative min-h-screen w-full overflow-x-clip bg-bg-void focus:outline-none selection:bg-accent-primary selection:text-bg-void"
            >
                {/* Ambient (Stars + Aurora + Noise) */}
                <AmbientSystem />
                {ready && <Vignette />}

                <div className="relative z-10">
                    <HeroSection />
                    <IdentitySection />
                    <StatsSection />
                    <CurrentRoleSection />
                    <ResearchSection />
                    <SecurityToolsSection />
                    <WorkSection />
                    <ExperienceSection />
                    <SkillDomains />
                    <CredibilitySection />
                    <TechSection />
                    <BlogPreviewSection />
                    <WorkWithMeSection />
                    <FinalCTA />
                </div>
            </main>
        </ErrorBoundary>
    );
}
