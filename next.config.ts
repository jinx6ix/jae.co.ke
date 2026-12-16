// next.config.ts — Jaetravel Expeditions standalone website (Payload removed)
import type { NextConfig } from 'next';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(__filename);

const nextConfig: NextConfig = {
  trailingSlash: false,

  // Required for Cloudflare Pages + OpenNext deployment: next build must
  // emit .next/standalone so @opennextjs/cloudflare can bundle it.
  output: 'standalone',

  images: {
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
    remotePatterns: [
      { protocol: 'https', hostname: 'www.jaetravel.co.ke', pathname: '/**' },
      { protocol: 'https', hostname: 'jae-images.c99c20d94dabd5f1b7a35c6c1fc791ec.r2.cloudflarestorage.com', pathname: '/**' },
      { protocol: 'https', hostname: 'images.jaetravel.co.ke', pathname: '/**' },
      { protocol: 'https', hostname: 'images.unsplash.com', pathname: '/**' },
      { protocol: 'https', hostname: 'i.ytimg.com', pathname: '/**' },
    ],
    localPatterns: [
      { pathname: '/*.png' },
      { pathname: '/*.jpg' },
      { pathname: '/*.jpeg' },
      { pathname: '/*.webp' },
      { pathname: '/*.svg' },
      { pathname: '/*.gif' },
      { pathname: '/*.ico' },
      { pathname: '/*.avif' },
      { pathname: '/**/*.png' },
      { pathname: '/**/*.jpg' },
      { pathname: '/**/*.jpeg' },
      { pathname: '/**/*.webp' },
      { pathname: '/**/*.svg' },
      { pathname: '/**/*.gif' },
      { pathname: '/**/*.ico' },
      { pathname: '/**/*.avif' },
    ],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    qualities: [75, 80],
  },

  compress: true,
  poweredByHeader: false,
  generateEtags: true,
  reactStrictMode: true,

  serverExternalPackages: ['@prisma/client', 'bcryptjs'],


  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    };
    return webpackConfig;
  },

  turbopack: {
    root: path.resolve(dirname),
  },

  async headers() {
    return [
      // ── Font caching (website) ──
      {
        source: '/(.*).(woff2|woff|ttf|otf)',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
      // ── Block private paths from indexing (website + extended for ops/cms) ──
      { source: '/api/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex' }] },
      // ── Security headers (website, global) ──
      {
        source: '/:path*',
        headers: [
          { key: 'X-DNS-Prefetch-Control', value: 'on' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'X-XSS-Protection', value: '1; mode=block' },
          { key: 'Referrer-Policy', value: 'origin-when-cross-origin' },
        ],
      },
    ];
  },

  async redirects() {
    return [
      // ── www canonical (website) ──
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'jaetravel.co.ke' }],
        destination: 'https://www.jaetravel.co.ke/:path*',
        permanent: true,
      },
      // ── Legacy query-param redirects (website) ──
      { source: '/:path*', has: [{ type: 'query', key: 'p', value: '2056' }], destination: 'https://www.jaetravel.co.ke/tours/maasai-cultural-experience', permanent: true },
      { source: '/:path*', has: [{ type: 'query', key: 'p', value: '2121' }], destination: 'https://www.jaetravel.co.ke/tours/serengeti-wildlife-safari', permanent: true },
      { source: '/:path*', has: [{ type: 'query', key: 'p', value: '2092' }], destination: 'https://www.jaetravel.co.ke/tours/gorilla-trekking-experience', permanent: true },

      // ── Consolidated Tour Routes (301 -> /tours) ──
      { source: '/tour', destination: '/tours', permanent: true },
      { source: '/tour/serengeti-migration-safari', destination: '/tours/serengeti-migration-tour', permanent: true },
      { source: '/tour/masai-mara-migration', destination: '/tours/masai-mara-luxury-safari', permanent: true },
      { source: '/tour/lake-nakuru', destination: '/tours/lake-nakuru-flamingo-spectacle', permanent: true },
      { source: '/tour/lake-nakuru-flamingo-safari', destination: '/tours/lake-nakuru-flamingo-spectacle', permanent: true },
      { source: '/tour/big-five-masai-mara', destination: '/tours/masai-mara-safari-adventure', permanent: true },
      { source: '/tour/birdwatching-packages', destination: '/birdwatching-safaris-east-africa', permanent: true },
      { source: '/tour/popular', destination: '/tours', permanent: true },
      { source: '/tour/:slug', destination: '/tours/:slug', permanent: true },
      { source: '/safari/1-day-maasai-mara', destination: '/tours/from-nairobi-maasai-mara-1-day-safari', permanent: true },
      { source: '/safari/7-days-luxury-kenya', destination: '/tours/masai-mara-luxury-safari', permanent: true },
      { source: '/safari/:slug', destination: '/tours', permanent: true },

      // ── Consolidated Destination Routes (301 -> /destinations) ──
      { source: '/destination', destination: '/destinations', permanent: true },
      { source: '/destination/:country', destination: '/destinations/:country', permanent: true },
      { source: '/destinations/amboseli', destination: '/destinations/kenya', permanent: true },
      { source: '/destinations/serengeti', destination: '/destinations/tanzania', permanent: true },
      { source: '/destinations/tsavo', destination: '/destinations/kenya', permanent: true },
      { source: '/destinations/lake-nakuru', destination: '/destinations/kenya', permanent: true },

      // ── Consolidated Vehicle Hire Routes (301 -> /vehicle-hire) ──
      { source: '/vehicles', destination: '/vehicle-hire', permanent: true },
      { source: '/vehicles/safari-land-cruiser', destination: '/vehicle-hire/toyota-landcruiser', permanent: true },
      { source: '/vehicles/premium-land-cruiser', destination: '/vehicle-hire/toyota-landcruiser', permanent: true },
      { source: '/vehicles/safari-accessible', destination: '/vehicle-hire/wheelchair-accessible-vehicle', permanent: true },
      { source: '/vehicles/premium-accessible', destination: '/vehicle-hire/wheelchair-accessible-vehicle', permanent: true },
      { source: '/vehicles/:slug', destination: '/vehicle-hire/:slug', permanent: true },
      { source: '/toyota-landcruiser', destination: '/vehicle-hire/toyota-landcruiser', permanent: true },
      { source: '/accessible-safari-report-2026', destination: '/accessible-safari-report-2027', permanent: true },
      { source: '/toyota-prado', destination: '/vehicle-hire/toyota-prado', permanent: true },
      { source: '/wheelchair-vehicle', destination: '/vehicle-hire/wheelchair-accessible-vehicle', permanent: true },
      { source: '/wheelchair-accessible-safari-landcruiser', destination: '/vehicle-hire/wheelchair-accessible-vehicle', permanent: true },
      { source: '/luxury-roof-top-camping', destination: '/vehicle-hire/luxury-roof-top-camping', permanent: true },

      // ── Consolidated Blog Routes (301 -> /blog) ──
      { source: '/blog-2', destination: '/blog', permanent: true },
      { source: '/6-sustainable-travel-tips-2', destination: '/blog/6-sustainable-travel-tips', permanent: true },

      // ── Consolidated Legacy WooCommerce Product Routes ──
      { source: '/product/toyota-prado', destination: '/vehicle-hire/toyota-prado', permanent: true },
      { source: '/product/luxury-roof-top-camping', destination: '/vehicle-hire/luxury-roof-top-camping', permanent: true },
      { source: '/product/6-sustainable-travel-tips', destination: '/blog/6-sustainable-travel-tips', permanent: true },
      { source: '/product/rwanda-accessible-gorilla-safari', destination: '/tours/gorilla-trekking-experience', permanent: true },
      { source: '/product/golden-monkey-gorilla-trekking-safari', destination: '/tours/golden-monkey-tracking', permanent: true },
      { source: '/product/best-of-kenya-tanzania', destination: '/tours/east-africa-grand-accessible-safari', permanent: true },
      { source: '/product/:slug', destination: '/tours', permanent: true },
    ];
  },

  typescript: { ignoreBuildErrors: true },
  compiler: { removeConsole: process.env.NODE_ENV === 'production' },

  // Static generation was spawning 7 workers, each writing thousands of
  // .rsc segment files into .next at once. On this machine (disk at 94%,
  // ~15 GB free) that exhausted the file handles and the prerender step
  // failed with "UNKNOWN: unknown error, open ... .segment.rsc" on
  // unrelated routes such as /booking/[slug] and /zh/tours.
  //
  // Capping the worker count to 2 serialises the writes enough for the
  // build to complete reliably. Raise it on a machine with more free
  // disk or more RAM.
  experimental: {
    cpus: 1,
    workerThreads: false,
  },
};

export default nextConfig;
