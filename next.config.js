/** @type {import('next').NextConfig} */

const nextConfig = {
  images: { 
    unoptimized: true,
    domains: [
      'lh3.googleusercontent.com', // Google profile images
      'avatars.githubusercontent.com', // GitHub profile images
      'cdn.discordapp.com', // Discord profile images
    ],
  },
};

module.exports = nextConfig;
