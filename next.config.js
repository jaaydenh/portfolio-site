/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // PDFKit reads its built-in font metrics relative to its own module.
    serverComponentsExternalPackages: ['pdfkit'],
  },
};

module.exports = nextConfig;
