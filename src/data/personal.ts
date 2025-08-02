export interface PersonalInfo {
  name: string;
  title: string;
  location: string;
  email: string;
  phone?: string;
  website?: string;
  github?: string;
  linkedin?: string;
  bio: string;
  tagline: string;
  avatar?: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startYear: number;
  endYear?: number;
  description?: string;
  achievements?: string[];
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  type: 'full-time' | 'part-time' | 'freelance' | 'contract' | 'internship';
  startDate: string;
  endDate?: string;
  current: boolean;
  location: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
  achievements?: string[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  date: string;
  category: 'project' | 'certification' | 'award' | 'milestone';
  icon?: string;
}

export interface Language {
  name: string;
  proficiency: 'native' | 'fluent' | 'advanced' | 'intermediate' | 'basic';
  description?: string;
}

export const personalInfo: PersonalInfo = {
  name: 'Mohammed Reda Elakhal',
  title: 'Full-Stack Developer',
  location: 'Morocco',
  email: 'mohammedredaelakhale@gmail.com',
  github: 'https://github.com/mohammed-reda-elakhal',
  linkedin: 'www.linkedin.com/in/mohammed-reda-elakhal',
  bio: 'Passionate full-stack developer with comprehensive expertise in both desktop and web application development. Specialized in creating robust, scalable solutions using modern technologies and best practices. Experienced in enterprise systems, e-commerce platforms, and innovative user interfaces.',
  tagline: 'Building digital solutions that make a difference',
  avatar: '/images/principale.png'
};

export const education: Education[] = [
  {
    id: 'computer-science',
    institution: 'University of Technology',
    degree: 'Bachelor\'s Degree',
    field: 'Computer Science',
    startYear: 2018,
    endYear: 2022,
    description: 'Comprehensive computer science education covering programming fundamentals, algorithms, data structures, database design, and software engineering principles.',
    achievements: [
      'Graduated with honors',
      'Specialized in software development and database systems',
      'Completed advanced coursework in web technologies',
      'Participated in programming competitions'
    ]
  }
];

export const experience: Experience[] = [
  {
    id: 'freelance-developer',
    title: 'Full-Stack Developer',
    company: 'Freelance',
    type: 'freelance',
    startDate: '2023-07',
    current: true,
    location: 'Morocco (Remote)',
    description: 'Developing custom software solutions for various clients, specializing in desktop applications, web platforms, and database systems. Providing end-to-end development services from concept to deployment.',
    responsibilities: [
      'Design and develop desktop applications using C# and .NET Framework',
      'Create modern web applications with React.js, Next.js, and Node.js',
      'Implement database solutions with SQL Server, MongoDB, and Supabase',
      'Collaborate with clients to understand requirements and deliver solutions',
      'Maintain and optimize existing applications for performance',
      'Provide technical consultation and system architecture guidance',
      'Manage project timelines and client communications'
    ],
    technologies: ['C#', 'JavaScript', 'TypeScript', 'React.js', 'Next.js', 'Node.js', 'SQL Server', 'MongoDB', 'Supabase'],
    achievements: [
      'Successfully delivered 5+ major projects across different domains',
      'Achieved 100% client satisfaction rate',
      'Reduced system downtime by 40% through monitoring solutions',
      'Improved business efficiency through custom management systems',
      'Built scalable applications serving 1000+ users'
    ]
  },
  {
    id: 'eromax-intern',
    title: 'Full-Stack Developer Intern',
    company: 'Eromax',
    type: 'internship',
    startDate: '2024-01',
    endDate: '2024-06',
    current: false,
    location: 'Morocco',
    description: 'Developed a comprehensive delivery management platform using MERN stack. Led the complete development lifecycle from requirements analysis to deployment, creating a scalable solution for modern logistics operations.',
    responsibilities: [
      'Designed and developed a complete delivery management system using MERN stack',
      'Implemented real-time order tracking with Socket.io integration',
      'Created multi-user authentication system (Admin, Client, Delivery Personnel)',
      'Built invoice management system with automated generation',
      'Developed integrated chat system for customer support and complaints',
      'Implemented digital wallet system with secure payment processing',
      'Created comprehensive analytics dashboard with real-time metrics',
      'Optimized database queries and application performance',
      'Collaborated with team members using Agile development methodology'
    ],
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Socket.io', 'JWT Authentication', 'Redux', 'Material-UI', 'Payment APIs'],
    achievements: [
      'Successfully delivered the complete delivery platform within 6 months',
      'Implemented real-time features serving 500+ concurrent users',
      'Reduced order processing time by 60% through automation',
      'Created scalable architecture supporting future growth',
      'Received excellent performance evaluation from supervisors',
      'Gained hands-on experience with enterprise-level development practices'
    ]
  }
];

export const achievements: Achievement[] = [
  {
    id: 'technician-management-system',
    title: 'Technician Intervention Management System',
    description: 'Developed a comprehensive desktop application for managing technician interventions, tracking KPIs, and monitoring system performance.',
    date: '2023-06',
    category: 'project',
    icon: '🔧'
  },
  {
    id: 'delivery-platform',
    title: 'Complete Delivery Management Platform (Eromax)',
    description: 'Built a full-featured MERN stack application during internship at Eromax with real-time tracking, multi-user profiles, integrated payment systems, and comprehensive analytics dashboard.',
    date: '2024-06',
    category: 'project',
    icon: '📦'
  },
  {
    id: 'crediny-system',
    title: 'Crediny Digital Credit Management',
    description: 'Created a modern web application that digitalizes traditional credit notebooks for small merchants.',
    date: '2023-09',
    category: 'project',
    icon: '💳'
  },
  {
    id: 'stock-management',
    title: 'Stock Management System',
    description: 'Developed an inventory tracking system with business intelligence features and Excel integration.',
    date: '2022-11',
    category: 'project',
    icon: '📊'
  },
  {
    id: 'portfolio-innovation',
    title: 'Interactive Portfolio Terminal',
    description: 'Designed and built an innovative portfolio website with terminal interface and advanced animations.',
    date: '2024-01',
    category: 'project',
    icon: '💻'
  },
  {
    id: 'fullstack-mastery',
    title: 'Full-Stack Development Mastery',
    description: 'Achieved proficiency in both frontend and backend technologies across multiple programming languages.',
    date: '2023-12',
    category: 'milestone',
    icon: '🚀'
  }
];

export const languages: Language[] = [
  {
    name: 'Arabic',
    proficiency: 'native',
    description: 'Native speaker'
  },
  {
    name: 'French',
    proficiency: 'fluent',
    description: 'Fluent in speaking, reading, and writing'
  },
  {
    name: 'English',
    proficiency: 'advanced',
    description: 'Advanced proficiency in technical communication and documentation'
  }
];

export const interests = [
  'Software Architecture',
  'Database Design',
  'User Experience Design',
  'Performance Optimization',
  'Open Source Contributions',
  'Technology Innovation',
  'Problem Solving',
  'Continuous Learning'
];

export const values = [
  'Quality Code',
  'User-Centered Design',
  'Continuous Improvement',
  'Collaboration',
  'Innovation',
  'Reliability',
  'Efficiency',
  'Professional Growth'
];

// Helper functions
export const getCurrentExperience = (): Experience[] => {
  return experience.filter(exp => exp.current);
};

export const getTotalExperienceYears = (): number => {
  const startDate = new Date('2021-06-01');
  const currentDate = new Date();
  const diffTime = Math.abs(currentDate.getTime() - startDate.getTime());
  const diffYears = Math.ceil(diffTime / (1000 * 60 * 60 * 24 * 365));
  return diffYears;
};

export const getRecentAchievements = (limit: number = 5): Achievement[] => {
  return achievements
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, limit);
};

export const getAchievementsByCategory = (category: Achievement['category']): Achievement[] => {
  return achievements.filter(achievement => achievement.category === category);
};
