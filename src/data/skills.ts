export interface Skill {
  id: string;
  name: string;
  category: string;
  proficiency: number; // 1-10 scale
  description: string;
  yearsOfExperience?: number;
  projects?: string[]; // Project IDs where this skill was used
}

export interface SkillCategory {
  id: string;
  name: string;
  icon: string;
  description: string;
  skills: string[]; // Skill IDs
}

export const skills: Skill[] = [
  // Programming Languages
  {
    id: 'csharp',
    name: 'C#',
    category: 'programming-languages',
    proficiency: 9,
    description: 'Advanced proficiency in C# for desktop applications, enterprise solutions, and .NET Framework development',
    yearsOfExperience: 4,
    projects: ['downtime-monitor', 'stock-management']
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'programming-languages',
    proficiency: 10,
    description: 'Expert-level JavaScript (ES6+) for modern web development, including advanced concepts and frameworks',
    yearsOfExperience: 3,
    projects: ['delivery-app', 'portfolio-terminal']
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'programming-languages',
    proficiency: 8,
    description: 'Strong TypeScript skills for type-safe development and large-scale applications',
    yearsOfExperience: 2,
    projects: ['crediny', 'portfolio-terminal']
  },
  {
    id: 'c',
    name: 'C',
    category: 'programming-languages',
    proficiency: 8,
    description: 'Solid foundation in C programming for algorithms, data structures, and system programming',
    yearsOfExperience: 3,
    projects: []
  },

  // Frontend Development
  {
    id: 'react',
    name: 'React.js',
    category: 'frontend',
    proficiency: 10,
    description: 'Expert in React.js with hooks, context, component architecture, and modern patterns',
    yearsOfExperience: 3,
    projects: ['delivery-app', 'portfolio-terminal']
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    category: 'frontend',
    proficiency: 9,
    description: 'Advanced Next.js development with SSR, SSG, API routes, and full-stack capabilities',
    yearsOfExperience: 1,
    projects: ['crediny', 'portfolio-terminal']
  },
  {
    id: 'html5',
    name: 'HTML5',
    category: 'frontend',
    proficiency: 10,
    description: 'Expert in semantic HTML5, accessibility, and modern web standards',
    yearsOfExperience: 4,
    projects: ['delivery-app', 'crediny', 'portfolio-terminal']
  },
  {
    id: 'css3',
    name: 'CSS3',
    category: 'frontend',
    proficiency: 10,
    description: 'Advanced CSS3 with Flexbox, Grid, animations, and responsive design',
    yearsOfExperience: 4,
    projects: ['delivery-app', 'crediny', 'portfolio-terminal']
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'frontend',
    proficiency: 10,
    description: 'Expert in utility-first CSS framework for rapid UI development',
    yearsOfExperience: 2,
    projects: ['crediny', 'portfolio-terminal']
  },
  {
    id: 'redux',
    name: 'Redux',
    category: 'frontend',
    proficiency: 8,
    description: 'State management with Redux for complex React applications',
    yearsOfExperience: 2,
    projects: ['delivery-app']
  },
  {
    id: 'material-ui',
    name: 'Material-UI',
    category: 'frontend',
    proficiency: 8,
    description: 'Component library for React applications with Material Design',
    yearsOfExperience: 2,
    projects: ['delivery-app']
  },

  // Backend Development
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'backend',
    proficiency: 10,
    description: 'Expert in Node.js runtime for server-side JavaScript development',
    yearsOfExperience: 3,
    projects: ['delivery-app']
  },
  {
    id: 'express',
    name: 'Express.js',
    category: 'backend',
    proficiency: 10,
    description: 'Advanced Express.js for RESTful APIs, middleware, and web applications',
    yearsOfExperience: 3,
    projects: ['delivery-app']
  },
  {
    id: 'rest-apis',
    name: 'REST APIs',
    category: 'backend',
    proficiency: 10,
    description: 'Expert in designing and implementing RESTful APIs with proper architecture',
    yearsOfExperience: 3,
    projects: ['delivery-app', 'crediny']
  },
  {
    id: 'jwt',
    name: 'JWT Authentication',
    category: 'backend',
    proficiency: 9,
    description: 'Secure authentication and authorization using JSON Web Tokens',
    yearsOfExperience: 2,
    projects: ['delivery-app']
  },
  {
    id: 'socketio',
    name: 'Socket.io',
    category: 'backend',
    proficiency: 8,
    description: 'Real-time communication and live updates in web applications',
    yearsOfExperience: 2,
    projects: ['delivery-app']
  },

  // Database Technologies
  {
    id: 'sql-server',
    name: 'SQL Server',
    category: 'database',
    proficiency: 9,
    description: 'Advanced SQL Server for enterprise database solutions and complex queries',
    yearsOfExperience: 4,
    projects: ['downtime-monitor', 'stock-management']
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'database',
    proficiency: 10,
    description: 'Expert in NoSQL document database with aggregation and indexing',
    yearsOfExperience: 3,
    projects: ['delivery-app']
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'database',
    proficiency: 10,
    description: 'Advanced MySQL for relational database design and optimization',
    yearsOfExperience: 4,
    projects: []
  },
  {
    id: 'supabase',
    name: 'Supabase',
    category: 'database',
    proficiency: 8,
    description: 'Modern backend-as-a-service with PostgreSQL and real-time features',
    yearsOfExperience: 1,
    projects: ['crediny']
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: 'database',
    proficiency: 7,
    description: 'Relational database with advanced features and JSON support',
    yearsOfExperience: 1,
    projects: ['crediny']
  },

  // Desktop Development
  {
    id: 'windows-forms',
    name: 'Windows Forms',
    category: 'desktop',
    proficiency: 9,
    description: 'Advanced Windows Forms development for desktop applications',
    yearsOfExperience: 4,
    projects: ['downtime-monitor', 'stock-management']
  },
  {
    id: 'entity-framework',
    name: 'Entity Framework',
    category: 'desktop',
    proficiency: 9,
    description: 'ORM for .NET applications with code-first and database-first approaches',
    yearsOfExperience: 3,
    projects: ['stock-management']
  },
  {
    id: 'dotnet-framework',
    name: '.NET Framework',
    category: 'desktop',
    proficiency: 9,
    description: 'Comprehensive .NET Framework for Windows application development',
    yearsOfExperience: 4,
    projects: ['downtime-monitor', 'stock-management']
  },
  {
    id: 'linq',
    name: 'LINQ',
    category: 'desktop',
    proficiency: 8,
    description: 'Language Integrated Query for data manipulation in .NET',
    yearsOfExperience: 3,
    projects: ['downtime-monitor', 'stock-management']
  },

  // Development Tools & Methodologies
  {
    id: 'git',
    name: 'Git Version Control',
    category: 'tools',
    proficiency: 10,
    description: 'Expert in Git for version control, branching, and collaboration',
    yearsOfExperience: 4,
    projects: ['delivery-app', 'crediny', 'portfolio-terminal']
  },
  {
    id: 'merise',
    name: 'Merise Methodology',
    category: 'tools',
    proficiency: 8,
    description: 'Database design and system analysis using Merise methodology',
    yearsOfExperience: 3,
    projects: []
  },
  {
    id: 'bcrypt',
    name: 'bcrypt',
    category: 'tools',
    proficiency: 8,
    description: 'Secure password hashing and authentication',
    yearsOfExperience: 2,
    projects: ['crediny']
  },
  {
    id: 'excel-integration',
    name: 'Excel Integration',
    category: 'tools',
    proficiency: 7,
    description: 'Data export and Excel file manipulation in applications',
    yearsOfExperience: 2,
    projects: ['stock-management']
  },

  // Web Technologies
  {
    id: 'web-audio-api',
    name: 'Web Audio API',
    category: 'web-technologies',
    proficiency: 7,
    description: 'Browser audio integration for interactive web applications',
    yearsOfExperience: 1,
    projects: ['portfolio-terminal']
  },
  {
    id: 'css-animations',
    name: 'CSS Animations',
    category: 'web-technologies',
    proficiency: 9,
    description: 'Advanced CSS animations and transitions for engaging user experiences',
    yearsOfExperience: 3,
    projects: ['portfolio-terminal', 'crediny']
  },
  {
    id: 'responsive-design',
    name: 'Responsive Design',
    category: 'web-technologies',
    proficiency: 10,
    description: 'Mobile-first responsive design for all screen sizes',
    yearsOfExperience: 4,
    projects: ['delivery-app', 'crediny', 'portfolio-terminal']
  }
];

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming-languages',
    name: 'Programming Languages',
    icon: '🔤',
    description: 'Core programming languages and syntax mastery',
    skills: ['csharp', 'javascript', 'typescript', 'c']
  },
  {
    id: 'frontend',
    name: 'Frontend Development',
    icon: '🎨',
    description: 'User interface and client-side development',
    skills: ['react', 'nextjs', 'html5', 'css3', 'tailwind', 'redux', 'material-ui']
  },
  {
    id: 'backend',
    name: 'Backend Development',
    icon: '⚙️',
    description: 'Server-side development and API design',
    skills: ['nodejs', 'express', 'rest-apis', 'jwt', 'socketio']
  },
  {
    id: 'database',
    name: 'Database Technologies',
    icon: '🗄️',
    description: 'Data storage, management, and optimization',
    skills: ['sql-server', 'mongodb', 'mysql', 'supabase', 'postgresql']
  },
  {
    id: 'desktop',
    name: 'Desktop Development',
    icon: '🖥️',
    description: 'Windows desktop application development',
    skills: ['windows-forms', 'entity-framework', 'dotnet-framework', 'linq']
  },
  {
    id: 'tools',
    name: 'Development Tools',
    icon: '🔧',
    description: 'Development methodologies and tools',
    skills: ['git', 'merise', 'bcrypt', 'excel-integration']
  },
  {
    id: 'web-technologies',
    name: 'Web Technologies',
    icon: '🌐',
    description: 'Modern web APIs and browser technologies',
    skills: ['web-audio-api', 'css-animations', 'responsive-design']
  }
];

// Helper functions
export const getSkillsByCategory = (categoryId: string): Skill[] => {
  const category = skillCategories.find(cat => cat.id === categoryId);
  if (!category) return [];
  
  return category.skills.map(skillId => 
    skills.find(skill => skill.id === skillId)
  ).filter(Boolean) as Skill[];
};

export const getSkillsByProject = (projectId: string): Skill[] => {
  return skills.filter(skill => 
    skill.projects && skill.projects.includes(projectId)
  );
};

export const getTopSkills = (limit: number = 10): Skill[] => {
  return skills
    .sort((a, b) => b.proficiency - a.proficiency)
    .slice(0, limit);
};
