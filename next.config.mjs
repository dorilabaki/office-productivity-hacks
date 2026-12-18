/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  async redirects() {
    // Duplicate articles merged into one page each (December 2026).
    return [
      {
        source: '/resources/groupby-pivotby-excel-formula-alternative-pivot-tables',
        destination: '/resources/groupby-pivotby-excel-functions-guide-2026/',
        permanent: true,
      },
      {
        source: '/resources/excel-copilot-plan-mode-review-edits-2026',
        destination: '/resources/excel-copilot-plan-mode-guide/',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
