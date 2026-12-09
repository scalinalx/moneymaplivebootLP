/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // TEMPORARY (2026-12-09): send the home page and the 10k Launch Lab page to
      // The Exit Plan program page. Delete these entries to restore both pages.
      { source: '/', destination: 'https://exitplan.howwegrowtoday.com/program/', permanent: false },
      { source: '/10k-launch-lab', destination: 'https://exitplan.howwegrowtoday.com/program/', permanent: false },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'randomuser.me',
      },
      {
        protocol: 'https',
        hostname: 'substackcdn.com',
      },
      {
        protocol: 'https',
        hostname: 'via.placeholder.com',
      },
      {
        protocol: 'https',
        hostname: 'firebasestorage.googleapis.com',
      },
    ],
  },
};

export default nextConfig;
