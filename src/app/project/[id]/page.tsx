import { notFound } from 'next/navigation';
import { projects } from '@/data/projects';
import Image from 'next/image';
import Link from 'next/link';

interface ProjectPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { id } = await params;
  const project = projects.find(p => p.id === id);

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <Link 
          href="/" 
          className="inline-block mb-8 text-green-400 hover:text-green-300 transition-colors"
        >
          ← Back to Terminal
        </Link>
        
        <div className="bg-gray-800 rounded-lg p-8">
          <h1 className="text-4xl font-bold mb-4 text-green-400">{project.name}</h1>
          
          {project.image && (
            <div className="mb-6">
              <Image
                src={project.image}
                alt={project.name}
                width={800}
                height={400}
                className="rounded-lg w-full h-auto"
              />
            </div>
          )}
          
          <p className="text-gray-300 text-lg mb-6 leading-relaxed">
            {project.description}
          </p>
          
          <div className="mb-6">
            <h2 className="text-2xl font-semibold mb-3 text-green-400">Technologies Used</h2>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((tech, index) => (
                <span 
                  key={index}
                  className="bg-green-400 text-black px-3 py-1 rounded-full text-sm font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
          
          {project.link && (
            <div className="flex gap-4">
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-400 text-black px-6 py-3 rounded-lg font-semibold hover:bg-green-300 transition-colors"
              >
                View Project
              </a>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id,
  }));
}
