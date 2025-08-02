import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import StructuredData from "@/components/StructuredData";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Mohammed Reda Elakhal - Full-Stack Developer | Interactive Portfolio Terminal",
    template: "%s | Mohammed Reda Elakhal"
  },
  description: "Innovative Full-Stack Developer from Morocco specializing in MERN stack, C#/.NET, and modern web applications. Explore my unique terminal-based portfolio interface showcasing projects, skills, and professional experience.",
  keywords: [
    "Mohammed Reda Elakhal",
    "Full-Stack Developer",
    "Morocco Developer",
    "MERN Stack",
    "React Developer",
    "Node.js Developer",
    "C# Developer",
    ".NET Developer",
    "TypeScript",
    "MongoDB",
    "SQL Server",
    "Interactive Portfolio",
    "Terminal Interface",
    "Web Developer",
    "Software Engineer",
    "Freelance Developer",
    "Modern Portfolio",
    "Responsive Design",
    "JavaScript Developer"
  ],
  authors: [{
    name: "Mohammed Reda Elakhal",
    url: "https://github.com/mohammed-reda-elakhal"
  }],
  creator: "Mohammed Reda Elakhal",
  publisher: "Mohammed Reda Elakhal",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://mohammed-reda-portfolio.vercel.app'), // Update with your actual domain
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://mohammed-reda-portfolio.vercel.app', // Update with your actual domain
    siteName: 'Mohammed Reda Elakhal Portfolio',
    title: 'Mohammed Reda Elakhal - Full-Stack Developer | Interactive Portfolio Terminal',
    description: 'Innovative Full-Stack Developer from Morocco specializing in MERN stack, C#/.NET, and modern web applications. Explore my unique terminal-based portfolio interface.',
    images: [
      {
        url: '/og-image.png', // You'll need to create this image
        width: 1200,
        height: 630,
        alt: 'Mohammed Reda Elakhal - Full-Stack Developer Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mohammed Reda Elakhal - Full-Stack Developer | Interactive Portfolio Terminal',
    description: 'Innovative Full-Stack Developer from Morocco specializing in MERN stack, C#/.NET, and modern web applications.',
    images: ['/og-image.png'], // Same image as OpenGraph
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
  verification: {
    google: 'your-google-verification-code', // Add your Google Search Console verification code
    // yandex: 'your-yandex-verification-code',
    // yahoo: 'your-yahoo-verification-code',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#000000" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <StructuredData type="person" />
        <StructuredData type="website" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
