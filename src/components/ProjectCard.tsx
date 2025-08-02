import Image from 'next/image';
import Link from 'next/link';

interface Project {
  id: string;
  name: string;
  description: string;
  tech: string[];
  link?: string;
  image?: string;
}

interface ProjectCardProps {
  project: Project;
  className?: string;
}

const ProjectCard = ({ project, className = '' }: ProjectCardProps) => {
  return (
    <div className={`bg-gray-800 rounded-lg overflow-hidden hover:bg-gray-700 transition-colors ${className}`}>
      {project.image && (
        <div className="relative h-48 w-full">
          <Image
            src={project.image}
            alt={project.name}
            fill
            className="object-cover"
          />
        </div>
      )}
      
      <div className="p-6">
        <h3 className="text-xl font-bold text-green-400 mb-2">{project.name}</h3>
        <p className="text-gray-300 mb-4 line-clamp-3">{project.description}</p>
        
        <div className="mb-4">
          <div className="flex flex-wrap gap-2">
            {project.tech.map((tech, index) => (
              <span 
                key={index}
                className="bg-green-400 text-black px-2 py-1 rounded text-xs font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
        
        <div className="flex gap-3">
          <Link
            href={`/project/${project.id}`}
            className="bg-green-400 text-black px-4 py-2 rounded font-semibold hover:bg-green-300 transition-colors text-sm"
          >
            View Details
          </Link>
          
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-green-400 text-green-400 px-4 py-2 rounded font-semibold hover:bg-green-400 hover:text-black transition-colors text-sm"
            >
              Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
