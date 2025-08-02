import type { Metadata } from 'next';
import Terminal from '@/components/Terminal';

export const metadata: Metadata = {
  title: 'Interactive Terminal Portfolio - Mohammed Reda Elakhal',
  description: 'Experience Mohammed Reda Elakhal\'s unique terminal-based portfolio interface. Navigate through projects, skills, and experience using command-line interface. A creative approach to showcasing full-stack development expertise.',
  keywords: [
    'Terminal Portfolio',
    'Interactive Terminal',
    'Command Line Portfolio',
    'Creative Portfolio',
    'Developer Terminal',
    'CLI Portfolio',
    'Terminal Interface',
    'Unique Portfolio Design',
    'Mohammed Reda Elakhal Terminal',
    'Interactive Developer Portfolio',
    'Terminal Commands',
    'Command Line Interface',
    'Creative Web Design',
    'Innovative Portfolio',
    'Terminal Experience'
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://mohammed-reda-portfolio.vercel.app/', // Update with your actual domain
    siteName: 'Mohammed Reda Elakhal Portfolio',
    title: 'Interactive Terminal Portfolio - Mohammed Reda Elakhal | Unique Developer Experience',
    description: 'Experience Mohammed Reda Elakhal\'s unique terminal-based portfolio interface. Navigate through projects, skills, and experience using command-line interface.',
    images: [
      {
        url: '/terminal-og-image.png', // You'll need to create this image
        width: 1200,
        height: 630,
        alt: 'Mohammed Reda Elakhal Terminal Portfolio Interface',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Interactive Terminal Portfolio - Mohammed Reda Elakhal',
    description: 'Experience a unique terminal-based portfolio interface. Navigate through projects, skills, and experience using command-line interface.',
    images: ['/terminal-og-image.png'],
    creator: '@mohammed_reda_dev', // Update with your actual Twitter handle
  },
};

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-green-400 font-mono">
      <Terminal />
    </main>
  );
}
