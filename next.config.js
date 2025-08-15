/** @type {import('next').NextConfig} */
const withBundleAnalyzer = require('@next/bundle-analyzer')({
    enabled: process.env.ANALYZE === 'true',
})

const nextConfig = {
    reactStrictMode: false,
    pageExtensions: ['page.tsx', 'page.js', 'page.ts'],
    sentry: {
        hideSourceMaps: true,
    },
    //   images: {
    //     unoptimized: true,
    //   },
    eslint: {
        ignoreDuringBuilds: false,
    },
    async rewrites() {
        console.log('Rewrites are being configured')
        return [
            {
                source: '/api/collections',
                destination: '...',
            },
            {
                source: '/api/collections/filters',
                destination:
                    '...',
            },
        ]
    },
    // experimental: { fallbackNodePolyfills: false },
}

module.exports = withBundleAnalyzer({
    ...nextConfig,
    webpack(config) {
        config.module.rules.push({
            test: /\.svg$/,
            use: ['@svgr/webpack'],
        })

        return config
    },
    output: 'standalone',
    images: {
        unoptimized: true,
        remotePatterns: [
            {
                protocol: 'https',
                hostname: '...',
            },
            {
                protocol: 'https',
                hostname: '...',
            },
            {
                protocol: 'https',
                hostname: '...',
                port: '',
                pathname: '**',
            },
            {
                protocol: 'https',
                hostname: '...',
                port: '',
                pathname: '**',
            },
            {
                protocol: 'https',
                hostname: '...',
                port: '',
                pathname: '**',
            },
            {
                protocol: 'http',
                hostname: 'localhost',
                port: '3000',
                pathname: '/storage/**',
            },
        ],
    },
})

// Injected content via Sentry wizard below

const { withSentryConfig } = require('@sentry/nextjs')

module.exports = withSentryConfig(
    module.exports,
    {
        // For all available options, see:
        // https://github.com/getsentry/sentry-webpack-plugin#options

        // Suppresses source map uploading logs during build
        silent: true,

        org: 'taex',
        project: 'javascript-nextjs',
    },
    {
        // For all available options, see:
        // https://docs.sentry.io/platforms/javascript/guides/nextjs/manual-setup/

        // Upload a larger set of source maps for prettier stack traces (increases build time)
        widenClientFileUpload: true,

        // Transpiles SDK to be compatible with IE11 (increases bundle size)
        transpileClientSDK: true,

        // Routes browser requests to Sentry through a Next.js rewrite to circumvent ad-blockers (increases server load)
        tunnelRoute: '/monitoring',

        // Hides source maps from generated client bundles
        hideSourceMaps: true,

        // Automatically tree-shake Sentry logger statements to reduce bundle size
        disableLogger: true,
    },
)
