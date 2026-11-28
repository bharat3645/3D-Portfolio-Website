'use client';

import dynamic from 'next/dynamic';
import { AuroraMesh } from '@/components/systems/AuroraMesh';

const StarsCanvas = dynamic(() => import('@/graphics/Stars').then((mod) => mod.StarsCanvas), {
    ssr: false,
});

/*
 * Background stack, deepest first: aurora colour mesh, then the star field.
 * Both are compositor-only (CSS-animated transforms over static textures), so
 * they add no main-thread work while scrolling. The old full-screen film-grain
 * layer on top of the page was removed: at 2.8% opacity it was invisible but
 * still composited over every frame.
 */
export function AmbientSystem() {
    return (
        <>
            <AuroraMesh />
            <div className="fixed inset-0 z-[-1] pointer-events-none overflow-hidden opacity-85" aria-hidden="true">
                <StarsCanvas />
            </div>
        </>
    );
}
