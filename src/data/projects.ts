export interface Project {
  id: string;
  name: string;
  description: string;
  tech: string[];
  link?: string;
  image?: string;
}

export const projects: Project[] = [
  {
    id: 'downtime-monitor',
    name: 'Technician Intervention Management System',
    description: 'A comprehensive desktop application built with C# and SQL Server for managing technician interventions and tracking their work performance. The system monitors machine downtime, tracks major problems, manages technician assignments, and calculates Key Performance Indicators (KPIs) for operational efficiency. Features include real-time intervention tracking, automated reporting, performance analytics, and comprehensive dashboard for management oversight.',
    tech: ['C#', 'SQL Server', '.NET Framework', 'Windows Forms', 'Crystal Reports', 'Entity Framework', 'LINQ'],
    image: '/images/downtime-monitor.png'
  },
  {
    id: 'delivery-app',
    name: 'Complete Delivery Management Platform',
    description: 'A full-featured delivery management system built with MERN stack offering comprehensive functionality for modern logistics operations. Features include advanced order tracking system, multi-user profiles (Admin, Client, Delivery Personnel), invoice management system, integrated chat system for customer complaints and support, digital wallet system with secure money management, real-time delivery tracking, automated notifications, payment processing, and comprehensive analytics dashboard. The platform handles the complete delivery lifecycle from order placement to final delivery confirmation.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Socket.io', 'JWT Authentication', 'Redux', 'Material-UI'],
    image: '/images/delivery-app.png'
  },
  {
    id: 'crediny',
    name: 'Crediny - Digital Credit Management System',
    description: 'A modern web application that digitalizes the traditional credit notebook used by small merchants (hanout) to track customer debts and payments. The system features secure merchant authentication, comprehensive client management with unique tracking codes, credit and payment recording, automated balance calculations, and detailed analytics dashboard. Includes a public interface where customers can view their balance and purchase history via unique codes. Built with Next.js and Supabase, featuring bcrypt security, real-time data updates, and comprehensive reporting with statistics for total credits, payments, remaining balances, and top debtors.',
    tech: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS', 'bcrypt', 'React Hook Form', 'Recharts'],
    image: '/images/crediny.png'
  },
  {
    id: 'stock-management',
    name: 'Simple Stock Management System',
    description: 'A comprehensive desktop application designed for efficient inventory tracking and business management. Built with C# Windows Forms and Entity Framework, the system handles product management, seller information tracking, and order processing with quantity operations. Features include date-driven business analysis, financial insights with income calculations, and data export capabilities to Excel sheets. The application provides a user-friendly interface for managing product quantities, tracking deliveries, analyzing business performance, and generating detailed reports. Demonstrates expertise in desktop application development with robust database integration and business logic implementation.',
    tech: ['C#', 'Windows Forms', 'Entity Framework', 'SQL Server', '.NET Framework', 'LINQ', 'Excel Integration'],
    image: '/images/stock-management.png'
  },
  {
    id: 'portfolio-terminal',
    name: 'Interactive Portfolio Terminal',
    description: 'A unique and innovative portfolio website designed as a fully functional terminal interface with authentic CLI experience. Features include typewriter animation with character-by-character text display, Web Audio API typing sounds with pitch variation, comprehensive skip functionality (key press, click, escape), two-level project navigation system, enhanced visual styling with ASCII art and progress bars, and professional command system (help, about, projects, skills, contact, cv). Built with modern React hooks, proper state management, audio context handling, and responsive design. Demonstrates creativity in web development, advanced TypeScript usage, complex animation systems, and innovative user experience design that stands out from traditional portfolio websites.',
    tech: ['Next.js', 'TypeScript', 'React Hooks', 'Tailwind CSS', 'Web Audio API', 'CSS Animations', 'State Management'],
    image: '/images/portfolio-terminal.png'
  }
];
