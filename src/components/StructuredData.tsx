import { personalInfo } from '@/data/personal';

interface StructuredDataProps {
  type: 'person' | 'website' | 'portfolio';
}

export default function StructuredData({ type }: StructuredDataProps) {
  const getStructuredData = () => {
    const baseUrl = 'https://mohammed-reda-portfolio.vercel.app'; // Update with your actual domain
    
    switch (type) {
      case 'person':
        return {
          "@context": "https://schema.org",
          "@type": "Person",
          "name": personalInfo.name,
          "jobTitle": "Full-Stack Developer",
          "description": "Innovative Full-Stack Developer from Morocco specializing in MERN stack, C#/.NET, and modern web applications",
          "url": baseUrl,
          "sameAs": [
            personalInfo.github,
            `https://${personalInfo.linkedin}`,
          ].filter(Boolean),
          "address": {
            "@type": "Place",
            "addressCountry": "Morocco"
          },
          "email": personalInfo.email,
          "knowsAbout": [
            "Full-Stack Development",
            "MERN Stack",
            "React.js",
            "Node.js",
            "TypeScript",
            "JavaScript",
            "C#",
            ".NET Framework",
            "MongoDB",
            "SQL Server",
            "Next.js",
            "Express.js",
            "Web Development",
            "Software Engineering",
            "Database Design",
            "API Development"
          ],
          "hasOccupation": {
            "@type": "Occupation",
            "name": "Full-Stack Developer",
            "description": "Develops both frontend and backend applications using modern technologies",
            "skills": "React, Node.js, TypeScript, C#, MongoDB, SQL Server"
          }
        };
        
      case 'website':
        return {
          "@context": "https://schema.org",
          "@type": "WebSite",
          "name": "Mohammed Reda Elakhal Portfolio",
          "description": "Interactive portfolio showcasing full-stack development projects and skills",
          "url": baseUrl,
          "author": {
            "@type": "Person",
            "name": personalInfo.name,
            "jobTitle": "Full-Stack Developer"
          },
          "inLanguage": "en-US",
          "copyrightYear": new Date().getFullYear(),
          "genre": "Portfolio",
          "keywords": "full-stack developer, portfolio, MERN stack, React, Node.js, TypeScript, C#, .NET"
        };
        
      case 'portfolio':
        return {
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          "name": "Mohammed Reda Elakhal - Interactive Portfolio",
          "description": "Modern interactive portfolio featuring terminal interface and comprehensive project showcase",
          "url": `${baseUrl}/portfolio`,
          "author": {
            "@type": "Person",
            "name": personalInfo.name,
            "jobTitle": "Full-Stack Developer",
            "email": personalInfo.email
          },
          "dateCreated": "2024-01-01",
          "dateModified": new Date().toISOString().split('T')[0],
          "inLanguage": "en-US",
          "genre": "Interactive Portfolio",
          "keywords": "interactive portfolio, modern design, full-stack projects, terminal interface",
          "about": [
            {
              "@type": "Thing",
              "name": "Full-Stack Development"
            },
            {
              "@type": "Thing", 
              "name": "MERN Stack"
            },
            {
              "@type": "Thing",
              "name": "Web Development"
            }
          ]
        };
        
      default:
        return null;
    }
  };

  const structuredData = getStructuredData();
  
  if (!structuredData) return null;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData, null, 2)
      }}
    />
  );
}
