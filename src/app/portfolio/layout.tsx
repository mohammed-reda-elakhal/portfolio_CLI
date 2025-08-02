import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Mohammed Reda Elakhal - Modern Portfolio',
  description: 'Interactive modern portfolio showcasing full-stack development expertise, projects, and professional experience.',
  keywords: 'full-stack developer, React, Next.js, TypeScript, C#, MongoDB, SQL Server, portfolio',
  authors: [{ name: 'Mohammed Reda Elakhal' }],
  openGraph: {
    title: 'Mohammed Reda Elakhal - Modern Portfolio',
    description: 'Interactive modern portfolio showcasing full-stack development expertise',
    type: 'website',
  },
};

export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
