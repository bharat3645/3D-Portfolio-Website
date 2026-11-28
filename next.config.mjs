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
            // Résumé links shared before the Nov 2026 update.
            { source: '/BSP-AI_ML_Resume.pdf', destination: '/Bharat_Singh_Parihar_Resume.pdf', permanent: true },
            { source: '/BSP-FullStack_Resume.pdf', destination: '/Bharat_Singh_Parihar_Resume.pdf', permanent: true },
        ];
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
