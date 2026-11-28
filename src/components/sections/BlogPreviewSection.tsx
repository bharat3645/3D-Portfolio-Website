'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import { blogPosts } from '@/data/blog-posts';
import { BlogCover, categoryAccent } from '@/components/graphics/BlogCover';
import { rv } from '@/components/ui/TextReveal';

const INITIAL_COUNT = 3;

export function BlogPreviewSection() {
    const [showAll, setShowAll] = useState(false);
    const visiblePosts = showAll ? blogPosts : blogPosts.slice(0, INITIAL_COUNT);
    const remaining = blogPosts.length - INITIAL_COUNT;

    // Cursor spotlight: the position is written to this section only (not <body>),
    // once per frame at most, so hovering never restyles the rest of the page.
    const sectionRef = useRef<HTMLElement>(null);
    const raf = useRef(0);
    const onMove = (e: React.MouseEvent) => {
        if (raf.current) return;
        const { clientX, clientY } = e;
        raf.current = requestAnimationFrame(() => {
            raf.current = 0;
            const el = sectionRef.current;
            if (!el) return;
            const r = el.getBoundingClientRect();
            el.style.setProperty('--mouse-x', `${clientX - r.left}px`);
            el.style.setProperty('--mouse-y', `${clientY - r.top}px`);
        });
    };

    return (
        <section ref={sectionRef} onMouseMove={onMove} className="relative z-10 overflow-hidden section-spotlight" id="blog">
            {/* Decorative bg text */}
            <div className="section-bg-text" aria-hidden="true">
                <span className="bg-drift">LOGS</span>
            </div>

            <div className="relative z-10 max-w-[90rem] mx-auto px-6 md:px-12 lg:px-16">
                <div className="pt-24 pb-16 flex items-end justify-between flex-wrap gap-6">
                    <div>
                        <p className="rv font-mono text-[10px] text-[#E61E32] tracking-[0.35em] uppercase mb-4">Engineering Logs</p>
                        <h2 className="rv font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight" style={rv(1)}>
                            Latest Logs
                        </h2>
                    </div>
                    <Link
                        href="/blog"
                        data-cursor="hover"
                        className="rv font-mono text-[10px] tracking-[0.25em] uppercase text-white/60 hover:text-[#E61E32] transition-colors duration-300 flex items-center gap-3 group"
                        style={rv(2)}
                    >
                        <span>All logs</span>
                        <svg aria-hidden="true" width="16" height="6" viewBox="0 0 16 6" fill="none" className="group-hover:translate-x-1 transition-transform duration-300">
                            <path d="M0 3h14M10 1l4 2-4 2" stroke="currentColor" strokeWidth="0.8" />
                        </svg>
                    </Link>
                </div>

                <div className="blog-cinematic-grid">
                    {visiblePosts.map((post, i) => (
                        <BlogCard key={post.slug} post={post} index={i} />
                    ))}
                </div>

                {!showAll && remaining > 0 && (
                    <div className="flex justify-center pt-12 pb-8">
                        <button
                            onClick={() => setShowAll(true)}
                            className="group flex items-center gap-4 font-mono text-[10px] tracking-[0.3em] uppercase text-white/60 hover:text-white transition-colors duration-300"
                            data-cursor="hover"
                        >
                            <span className="w-8 h-px bg-white/15 group-hover:w-14 group-hover:bg-white/40 transition-all duration-500" />
                            Load more logs ({remaining})
                            <span className="w-8 h-px bg-white/15 group-hover:w-14 group-hover:bg-white/40 transition-all duration-500" />
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
}

function BlogCard({ post, index }: { post: typeof blogPosts[0]; index: number }) {
    const accent = categoryAccent(post.category);

    return (
        <div className="rv" style={rv(index % 3)}>
            <Link href={`/blog/${post.slug}`} className="blog-cinematic-card group block" data-cursor="hover">
                <div className="relative w-full aspect-video overflow-hidden rounded-sm mb-6 border border-white/[0.06] transition-colors duration-500 group-hover:border-white/[0.14]">
                    <div className="absolute inset-0 transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]">
                        <BlogCover slug={post.slug} accent={accent} index={index} label={post.title} />
                    </div>
                    <div className="absolute top-3 left-3">
                        <span
                            className="font-mono text-[9px] tracking-[0.2em] uppercase px-2 py-1 rounded-full border"
                            style={{ color: accent, borderColor: `${accent}40`, background: `${accent}14` }}
                        >
                            {post.category}
                        </span>
                    </div>
                </div>

                <div className="flex items-center gap-3 mb-3">
                    <time dateTime={post.date} className="font-mono text-[10px] text-white/60 tracking-widest">{post.date}</time>
                    <span className="w-px h-3 bg-white/10" />
                    <span className="font-mono text-[10px] text-white/60 tracking-widest">{post.readTime}</span>
                </div>

                <h3 className="font-display text-xl md:text-2xl font-bold text-white leading-snug tracking-tight mb-3 group-hover:text-white/90 transition-colors">
                    {post.title}
                </h3>

                <p className="text-white/60 text-sm font-light leading-relaxed line-clamp-2">{post.excerpt}</p>
            </Link>
        </div>
    );
}
