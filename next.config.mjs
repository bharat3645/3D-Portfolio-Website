/** @type {import('next').NextConfig} */
const nextConfig = {
    /* config options here */
    typescript: {
        ignoreBuildErrors: true,
    },
    eslint: {
        ignoreDuringBuilds: true,
    },
    // Image optimization
    images: {
        formats: ['image/avif', 'image/webp'],
        deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
        imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
        minimumCacheTTL: 60,
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'picsum.photos',
                port: '',
                pathname: '/**',
            },
            {
                protocol: 'https',
                hostname: 'images.unsplash.com',
                port: '',
                pathname: '/**',
            },
        ],
    },

    // Compiler optimizations
    compiler: {
        removeConsole: process.env.NODE_ENV === 'production' ? {
            exclude: ['error', 'warn'],
        } : false,
    },

    // Performance optimizations
    swcMinify: true,

    // Production optimizations
    compress: true,
    poweredByHeader: false,

    async redirects() {
        return [
            // Old Vercel host -> canonical domain, so link equity consolidates on one origin.
            {
                source: '/:path*',
                has: [{ type: 'host', value: 'bharat3645.vercel.app' }],
                destination: 'https://bharat.astraonlabs.com/:path*',
                permanent: true,
            },
            // Résumé PDFs are offline for now (CV on request). Temporary, so they can return.
            { source: '/Bharat_Singh_Parihar_Resume.pdf', destination: '/#work-with-me', permanent: false },
            { source: '/BSP-AI_ML_Resume.pdf', destination: '/#work-with-me', permanent: false },
            { source: '/BSP-FullStack_Resume.pdf', destination: '/#work-with-me', permanent: false },
        ];
    },

    async rewrites() {
        const wantsMd = [{ type: 'header', key: 'accept', value: '.*text/markdown.*' }];
        return {
            beforeFiles: [
                { source: '/index.md', destination: '/md' },
                { source: '/work/:id.md', destination: '/md/work/:id' },
                { source: '/blog/:slug.md', destination: '/md/blog/:slug' },
                { source: '/', has: wantsMd, destination: '/md' },
                { source: '/work/:id', has: wantsMd, destination: '/md/work/:id' },
                { source: '/blog/:slug', has: wantsMd, destination: '/md/blog/:slug' },
            ],
        };
    },

    async headers() {
        return [
            {
                source: '/:path*',
                headers: [
                    { key: 'X-Content-Type-Options', value: 'nosniff' },
                    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
                    { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
                    { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
                ],
            },
            {
                // Pages negotiate HTML vs Markdown on Accept.
                source: '/((?!_next|api|md).*)',
                headers: [{ key: 'Vary', value: 'Accept' }],
            },
            {
                source: '/sw.js',
                headers: [{ key: 'Cache-Control', value: 'no-cache, no-store, must-revalidate' }],
            },
        ];
    },

    // Experimental features for better performance
    experimental: {
        optimizeCss: false,
    },
};

export default nextConfig;
