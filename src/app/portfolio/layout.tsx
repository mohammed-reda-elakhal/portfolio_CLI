import type { Metadata } from 'next';
import StructuredData from '@/components/StructuredData';

export const metadata: Metadata = {
  title: 'Modern Interactive Portfolio - Projects & Skills Showcase',
  description: 'Explore Mohammed Reda Elakhal\'s modern interactive portfolio featuring full-stack projects, technical skills, professional experience, and innovative web solutions. Built with React, Next.js, and cutting-edge technologies.',
  keywords: [
    'Mohammed Reda Elakhal Portfolio',
    'Modern Portfolio Design',
    'Interactive Portfolio',
    'Full-Stack Projects',
    'MERN Stack Projects',
    'React Portfolio',
    'Next.js Portfolio',
    'C# Projects',
    '.NET Applications',
    'MongoDB Projects',
    'TypeScript Projects',
    'Professional Experience',
    'Technical Skills',
    'Web Development Portfolio',
    'Software Engineer Portfolio',
    'Morocco Developer Portfolio',
    'Responsive Portfolio',
    'Creative Portfolio Design',
    'Developer Showcase'
  ],
  authors: [{
    name: 'Mohammed Reda Elakhal',
    url: 'https://github.com/mohammed-reda-elakhal'
  }],
  alternates: {
    canonical: '/portfolio',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://mohammed-reda-portfolio.vercel.app/portfolio', // Update with your actual domain
    siteName: 'Mohammed Reda Elakhal Portfolio',
    title: 'Modern Interactive Portfolio - Mohammed Reda Elakhal | Projects & Skills Showcase',
    description: 'Explore Mohammed Reda Elakhal\'s modern interactive portfolio featuring full-stack projects, technical skills, professional experience, and innovative web solutions.',
    images: [
      {
        url: '/portfolio-og-image.png', // You'll need to create this image
        width: 1200,
        height: 630,
        alt: 'Mohammed Reda Elakhal Modern Portfolio - Projects and Skills Showcase',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Modern Interactive Portfolio - Mohammed Reda Elakhal | Projects & Skills',
    description: 'Explore Mohammed Reda Elakhal\'s modern interactive portfolio featuring full-stack projects, technical skills, and professional experience.',
    images: ['/portfolio-og-image.png'],
    creator: '@mohammed_reda_dev', // Update with your actual Twitter handle
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <StructuredData type="portfolio" />
      {children}
    </>
  );
}
