'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { personalInfo, experience, education, achievements, languages } from '@/data/personal';
import { projects, Project } from '@/data/projects';
import { skills, skillCategories, getSkillsByCategory, getTopSkills } from '@/data/skills';

// Floating Navigation Component
interface FloatingNavbarProps {
  activeSection: string;
}

const FloatingNavbar: React.FC<FloatingNavbarProps> = ({ activeSection }) => {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  const navItems = [
    { id: 'hero', icon: '🏠', label: 'Home', color: 'from-emerald-500 to-teal-500', type: 'section' },
    { id: 'projects', icon: '💼', label: 'Projects', color: 'from-blue-500 to-cyan-500', type: 'section' },
    { id: 'skills', icon: '⚡', label: 'Skills', color: 'from-purple-500 to-pink-500', type: 'section' },
    { id: 'experience', icon: '🚀', label: 'Experience', color: 'from-orange-500 to-red-500', type: 'section' },
    { id: 'contact', icon: '📧', label: 'Contact', color: 'from-green-500 to-emerald-500', type: 'section' },
    { id: 'terminal', icon: '💻', label: 'Terminal', color: 'from-gray-500 to-slate-500', type: 'action' }
  ];

  const handleNavClick = (item: any) => {
    if (item.type === 'action' && item.id === 'terminal') {
      // Navigate to terminal page
      window.location.href = '/';
    } else {
      // Scroll to section
      const element = document.getElementById(item.id);
      if (element) {
        element.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    }
  };

  return (
    <motion.div
      className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50"
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 1 }}
    >
      {/* Navigation Container */}
      <div className="relative bg-slate-900/90 backdrop-blur-xl border border-slate-700/50 rounded-2xl px-4 py-3 shadow-2xl shadow-black/25">
        {/* Background Glow */}
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-cyan-500/10 rounded-2xl blur-xl"></div>

        {/* Navigation Items */}
        <div className="relative flex items-center space-x-2">
          {navItems.map((item, index) => {
            const isActive = item.type === 'section' ? activeSection === item.id : false;
            const isHovered = hoveredItem === item.id;

            return (
              <div key={item.id} className="relative">
                {/* Tooltip */}
                <AnimatePresence>
                  {isHovered && (
                    <motion.div
                      className="absolute bottom-full mb-3 left-1/2 transform -translate-x-1/2"
                      initial={{ opacity: 0, y: 10, scale: 0.8 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.8 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="bg-slate-800/95 backdrop-blur-sm text-white px-3 py-2 rounded-lg text-sm font-medium border border-slate-600/50 shadow-lg">
                        {item.label}
                        {/* Tooltip Arrow */}
                        <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-slate-800/95"></div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Navigation Button */}
                <motion.button
                  onClick={() => handleNavClick(item)}
                  onMouseEnter={() => setHoveredItem(item.id)}
                  onMouseLeave={() => setHoveredItem(null)}
                  className={`relative w-12 h-12 rounded-xl flex items-center justify-center text-xl transition-all duration-300 cursor-pointer ${
                    item.id === 'terminal'
                      ? isHovered
                        ? 'bg-gradient-to-r ' + item.color + ' text-white shadow-md transform scale-105 ring-2 ring-gray-400/50'
                        : 'text-slate-300 hover:text-white hover:bg-gradient-to-r hover:' + item.color + ' border border-slate-600/50'
                      : isActive
                      ? 'bg-gradient-to-r ' + item.color + ' text-white shadow-lg'
                      : isHovered
                      ? 'bg-gradient-to-r ' + item.color + ' text-white shadow-md transform scale-105'
                      : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
                  }`}
                  whileHover={{
                    scale: isActive ? 1.05 : 1.1,
                    y: -2
                  }}
                  whileTap={{ scale: 0.95 }}
                  animate={item.id === 'terminal' ? (
                    isHovered ? {
                      boxShadow: [
                        "0 0 0 0 rgba(107, 114, 128, 0.4)",
                        "0 0 0 6px rgba(107, 114, 128, 0)",
                        "0 0 0 0 rgba(107, 114, 128, 0)"
                      ]
                    } : {}
                  ) : isActive ? {
                    boxShadow: [
                      "0 0 0 0 rgba(16, 185, 129, 0.4)",
                      "0 0 0 8px rgba(16, 185, 129, 0)",
                      "0 0 0 0 rgba(16, 185, 129, 0)"
                    ]
                  } : isHovered ? {
                    boxShadow: [
                      "0 0 0 0 rgba(59, 130, 246, 0.3)",
                      "0 0 0 6px rgba(59, 130, 246, 0)",
                      "0 0 0 0 rgba(59, 130, 246, 0)"
                    ]
                  } : {}}
                  transition={{
                    boxShadow: {
                      duration: 1.5,
                      repeat: Infinity
                    },
                    scale: { duration: 0.2 },
                    backgroundColor: { duration: 0.3 }
                  }}
                  style={{
                    cursor: 'pointer'
                  }}
                >
                  {/* Active Indicator */}
                  {isActive && (
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-white/20 to-white/10 rounded-xl"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  )}

                  {/* Icon */}
                  <motion.span
                    className="relative z-10"
                    animate={isActive ? {
                      rotate: [0, 10, -10, 0],
                      scale: [1, 1.1, 1]
                    } : isHovered ? {
                      rotate: [0, 5, -5, 0],
                      scale: [1, 1.05, 1]
                    } : {}}
                    transition={{
                      duration: isActive ? 2 : 1.5,
                      repeat: (isActive || isHovered) ? Infinity : 0,
                      repeatDelay: isActive ? 3 : 2
                    }}
                    whileHover={{
                      rotate: 15,
                      scale: 1.1
                    }}
                  >
                    {item.icon}
                  </motion.span>

                  {/* Ripple Effect on Click */}
                  <motion.div
                    className="absolute inset-0 rounded-xl"
                    initial={{ scale: 0, opacity: 0.5 }}
                    whileTap={{ scale: 2, opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    style={{
                      background: `linear-gradient(45deg, ${item.color.split(' ')[1]}, ${item.color.split(' ')[3]})`
                    }}
                  />
                </motion.button>

                {/* Active Dot Indicator */}
                {isActive && (
                  <motion.div
                    className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 bg-white rounded-full"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Floating Particles */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-emerald-400/40 rounded-full"
            style={{
              left: `${20 + i * 30}%`,
              top: `${10 + i * 20}%`,
            }}
            animate={{
              y: [0, -10, 0],
              opacity: [0.4, 1, 0.4],
              scale: [1, 1.2, 1]
            }}
            transition={{
              duration: 2 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.5,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>
    </motion.div>
  );
};

const ModernPortfolio = () => {
  const [activeSection, setActiveSection] = useState('hero');
  const [isLoaded, setIsLoaded] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    setIsLoaded(true);

    // Scroll detection for active section
    const handleScroll = () => {
      const sections = ['hero', 'projects', 'skills', 'experience', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openProjectModal = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeProjectModal = () => {
    setIsModalOpen(false);
    document.body.style.overflow = 'unset';
    setTimeout(() => setSelectedProject(null), 300);
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const scaleOnHover = {
    whileHover: { scale: 1.05 },
    whileTap: { scale: 0.95 }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-zinc-900 text-white">
      {/* Hero Section - Who I Am */}
      <section id="hero" className="relative py-20 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"></div>
        <motion.div
          className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-20 left-20 w-80 h-80 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          {/* Header Section */}
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="inline-block"
            >
              <span className="px-4 py-2 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/30 rounded-full text-emerald-300 text-sm font-medium backdrop-blur-sm">
                ✨ Welcome to my digital space
              </span>
            </motion.div>

            <motion.h1
              className="text-4xl md:text-7xl font-bold mt-8 mb-6 leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              <span className="text-slate-100">Hi, I'm </span>
              <br className="md:hidden" />
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
                  {personalInfo.name}
                </span>
                <motion.div
                  className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 1, duration: 0.8 }}
                />
              </span>
            </motion.h1>

            <motion.div
              className="flex items-center justify-center gap-3 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              <div className="w-12 h-px bg-gradient-to-r from-transparent to-emerald-400"></div>
              <span className="text-xl md:text-2xl text-slate-300 font-light px-4">
                {personalInfo.title} from {personalInfo.location}
              </span>
              <div className="w-12 h-px bg-gradient-to-l from-transparent to-emerald-400"></div>
            </motion.div>
          </div>

          {/* Main Content Area */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 1 }}
          >
            {/* Glassmorphism Container */}
            <div className="relative bg-gradient-to-br from-slate-800/40 via-slate-700/30 to-slate-800/40 backdrop-blur-xl rounded-3xl p-8 md:p-12 border border-slate-600/30 shadow-2xl overflow-hidden">
              {/* Decorative Elements */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-emerald-500/20 to-transparent rounded-full blur-2xl"></div>
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-teal-500/20 to-transparent rounded-full blur-2xl"></div>

              {/* Content Grid */}
              <div className="relative z-10 grid lg:grid-cols-5 gap-12 items-center">
                {/* Text Content - 3 columns */}
                <div className="lg:col-span-3 space-y-8">
                  <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8, duration: 0.8 }}
                  >
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">
                      <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                        Who I Am
                      </span>
                    </h2>

                    <div className="space-y-6">
                      <p className="text-lg md:text-xl text-slate-300 leading-relaxed">
                        {personalInfo.bio}
                      </p>

                      <motion.blockquote
                        className="relative pl-6 border-l-4 border-gradient-to-b from-emerald-400 to-teal-400"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 1.2, duration: 0.8 }}
                      >
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-emerald-400 to-teal-400 rounded-full"></div>
                        <p className="text-xl md:text-2xl font-medium bg-gradient-to-r from-emerald-300 to-teal-300 bg-clip-text text-transparent italic">
                          "{personalInfo.tagline}"
                        </p>
                      </motion.blockquote>
                    </div>
                  </motion.div>

                  {/* Enhanced Skills Badges */}
                  <motion.div
                    className="space-y-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.4, duration: 0.8 }}
                  >
                    <h3 className="text-lg font-semibold text-slate-200 mb-4">Core Strengths</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {[
                        { icon: "🎯", title: "Problem Solver", desc: "Complex challenges, elegant solutions" },
                        { icon: "💡", title: "Innovation Focused", desc: "Cutting-edge technologies & approaches" },
                        { icon: "🚀", title: "Continuous Learner", desc: "Always evolving, always improving" },
                        { icon: "⚡", title: "Performance Driven", desc: "Optimized, scalable, efficient code" }
                      ].map((strength, index) => (
                        <motion.div
                          key={strength.title}
                          className="group relative bg-gradient-to-br from-slate-700/50 to-slate-800/50 p-4 rounded-xl border border-slate-600/30 hover:border-emerald-500/50 transition-all duration-300 cursor-pointer"
                          whileHover={{ scale: 1.02, y: -2 }}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 1.6 + index * 0.1, duration: 0.6 }}
                        >
                          <div className="flex items-start space-x-3">
                            <span className="text-2xl">{strength.icon}</span>
                            <div>
                              <h4 className="font-semibold text-slate-200 group-hover:text-emerald-300 transition-colors">
                                {strength.title}
                              </h4>
                              <p className="text-sm text-slate-400 group-hover:text-slate-300 transition-colors">
                                {strength.desc}
                              </p>
                            </div>
                          </div>
                          <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/0 to-teal-500/0 group-hover:from-emerald-500/5 group-hover:to-teal-500/5 rounded-xl transition-all duration-300"></div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                </div>

                {/* Character Image - 2 columns */}
                <motion.div
                  className="lg:col-span-2 flex justify-center lg:justify-end"
                  initial={{ opacity: 0, scale: 0.8, x: 50 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  transition={{ delay: 1, duration: 1, ease: "easeOut" }}
                >
                  <div className="relative">
                    {/* Floating Elements */}
                    <motion.div
                      className="absolute -top-4 -left-4 w-8 h-8 bg-emerald-400/30 rounded-full blur-sm"
                      animate={{
                        y: [0, -10, 0],
                        opacity: [0.3, 0.6, 0.3]
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />
                    <motion.div
                      className="absolute -bottom-6 -right-6 w-6 h-6 bg-teal-400/40 rounded-full blur-sm"
                      animate={{
                        y: [0, 10, 0],
                        opacity: [0.4, 0.7, 0.4]
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 1
                      }}
                    />

                    {/* Main Character Container */}
                    <motion.div
                      className="relative bg-gradient-to-br from-slate-700/30 to-slate-800/30 p-8 rounded-2xl backdrop-blur-sm border border-slate-600/20"
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Image
                        src="/images/principale.png"
                        alt={personalInfo.name}
                        width={320}
                        height={320}
                        className="relative z-10 drop-shadow-2xl"
                      />

                      {/* Subtle Glow Effect */}
                      <div className="absolute inset-0 bg-gradient-to-t from-emerald-500/10 via-transparent to-teal-500/10 rounded-2xl"></div>
                    </motion.div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects Section - Main Showcase */}
      <section id="projects" className="relative py-32 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900"></div>
        <motion.div
          className="absolute top-1/4 left-10 w-72 h-72 bg-gradient-to-r from-emerald-500/5 to-teal-500/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-10 w-96 h-96 bg-gradient-to-r from-cyan-500/5 to-blue-500/5 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.5, 0.2]
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12 md:mb-20 px-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="inline-block mb-4 md:mb-6"
            >
              <span className="px-4 md:px-6 py-2 md:py-3 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/30 rounded-full text-emerald-300 text-xs md:text-sm font-medium backdrop-blur-sm">
                🚀 Featured Work
              </span>
            </motion.div>

            <motion.h2
              className="text-3xl md:text-5xl lg:text-7xl font-bold mb-4 md:mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
                My Projects
              </span>
            </motion.h2>

            <motion.p
              className="text-base md:text-xl lg:text-2xl text-slate-300 max-w-4xl mx-auto leading-relaxed px-4"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              A curated collection of my most impactful work, showcasing technical expertise
              across different domains and cutting-edge technologies
            </motion.p>
          </motion.div>

          {/* Projects Timeline */}
          <div className="relative max-w-6xl mx-auto">
            {/* Central Timeline Line - Hidden on mobile */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-emerald-400 via-teal-400 to-cyan-400 rounded-full opacity-30"></div>

            {/* Mobile Timeline Line - Left side on mobile */}
            <div className="md:hidden absolute left-6 top-0 w-0.5 h-full bg-gradient-to-b from-emerald-400 via-teal-400 to-cyan-400 rounded-full opacity-40"></div>

            {/* Timeline Nodes */}
            <motion.div
              className="space-y-12 md:space-y-24"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.2
                  }
                }
              }}
            >
              {projects.map((project, index) => {
                const isEven = index % 2 === 0;
                return (
                  <motion.div
                    key={project.id}
                    className={`relative flex items-center ${
                      // Mobile: all cards align left, Desktop: alternating
                      'justify-start md:' + (isEven ? 'justify-start' : 'justify-end')
                    }`}
                    variants={{
                      hidden: {
                        opacity: 0,
                        x: -50, // Consistent left slide on mobile
                        scale: 0.9
                      },
                      visible: {
                        opacity: 1,
                        x: 0,
                        scale: 1,
                        transition: {
                          duration: 0.8,
                          ease: "easeOut"
                        }
                      }
                    }}
                  >
                    {/* Timeline Node - Desktop center, Mobile left */}
                    <motion.div
                      className="absolute left-6 md:left-1/2 transform md:-translate-x-1/2 z-20"
                      whileHover={{ scale: 1.2 }}
                    >
                      <div className="w-4 h-4 md:w-6 md:h-6 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full border-2 md:border-4 border-slate-900 shadow-lg shadow-emerald-500/25">
                        <motion.div
                          className="w-full h-full bg-gradient-to-r from-emerald-300 to-teal-300 rounded-full"
                          animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.8, 1, 0.8]
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            delay: index * 0.5
                          }}
                        />
                      </div>
                    </motion.div>

                    {/* Project Card */}
                    <motion.div
                      className={`group relative cursor-pointer w-full ${
                        // Mobile: consistent left margin, Desktop: alternating
                        'ml-16 md:max-w-lg md:' + (isEven ? 'mr-auto md:pr-16' : 'ml-auto md:pl-16')
                      }`}
                      whileHover={{
                        scale: 1.01,
                        y: -3
                      }}
                      onClick={() => openProjectModal(project)}
                    >
                      {/* Connection Line to Timeline - Desktop only */}
                      <div className={`hidden md:block absolute top-1/2 ${isEven ? 'right-8' : 'left-8'} w-8 h-px bg-gradient-to-${isEven ? 'r' : 'l'} from-emerald-400/50 to-transparent`}></div>

                      {/* Card Container */}
                      <div className="relative bg-gradient-to-br from-slate-800/80 via-slate-700/60 to-slate-800/80 backdrop-blur-xl rounded-2xl md:rounded-3xl overflow-hidden border border-slate-600/40 shadow-2xl group-hover:border-emerald-500/60 transition-all duration-500">
                        {/* Animated Background Gradient */}
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 via-teal-500/0 to-cyan-500/0 group-hover:from-emerald-500/10 group-hover:via-teal-500/10 group-hover:to-cyan-500/10 transition-all duration-500"
                        />

                        {/* Project Number Badge */}
                        <div className={`absolute top-4 md:top-6 ${
                          // Mobile: always top-right, Desktop: alternating
                          'right-4 md:' + (isEven ? 'left-6' : 'right-6')
                        } z-20`}>
                          <motion.div
                            className="w-8 h-8 md:w-12 md:h-12 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full flex items-center justify-center text-white font-bold text-sm md:text-lg shadow-lg shadow-emerald-500/25"
                            whileHover={{ rotate: 360 }}
                            transition={{ duration: 0.6 }}
                          >
                            {String(index + 1).padStart(2, '0')}
                          </motion.div>
                        </div>

                        {/* Project Image Section */}
                        <div className="relative h-40 md:h-56 overflow-hidden">
                          <div className="relative w-full h-full">
                            {project.image ? (
                              <Image
                                src={project.image}
                                alt={project.name}
                                fill
                                className="object-cover transition-all duration-500 group-hover:scale-105"
                                sizes="(max-width: 768px) 100vw, 50vw"
                              />
                            ) : (
                              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-slate-700 to-slate-800">
                                <motion.div
                                  className="text-4xl md:text-8xl opacity-40 group-hover:opacity-70 transition-opacity duration-500"
                                  whileHover={{ scale: 1.1, rotate: 10 }}
                                >
                                  {index === 0 ? '🔧' : index === 1 ? '📦' : index === 2 ? '💳' : index === 3 ? '📊' : '💻'}
                                </motion.div>
                              </div>
                            )}

                            {/* Image Overlays */}
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"></div>
                            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 to-teal-500/0 group-hover:from-emerald-500/20 group-hover:to-teal-500/20 transition-all duration-500"></div>
                          </div>

                          {/* Floating Tech Badge */}
                          <motion.div
                            className={`absolute top-3 md:top-4 ${
                              // Mobile: always left, Desktop: alternating
                              'left-3 md:' + (isEven ? 'right-4' : 'left-4')
                            } px-2 md:px-4 py-1 md:py-2 bg-slate-900/90 backdrop-blur-sm rounded-full border border-emerald-500/50`}
                            animate={{
                              y: [0, -3, 0],
                              opacity: [0.8, 1, 0.8]
                            }}
                            transition={{
                              duration: 3,
                              repeat: Infinity,
                              delay: index * 0.7
                            }}
                          >
                            <span className="text-xs md:text-sm font-medium text-emerald-300">
                              {project.tech[0]}
                            </span>
                          </motion.div>
                        </div>

                        {/* Content Section */}
                        <div className="relative z-10 p-4 md:p-8">
                          <motion.h3
                            className="text-lg md:text-2xl lg:text-3xl font-bold mb-3 md:mb-4 text-slate-100 group-hover:text-emerald-300 transition-colors duration-500"
                            whileHover={{ x: isEven ? 3 : -3 }}
                          >
                            {project.name}
                          </motion.h3>

                          <p className="text-slate-400 mb-4 md:mb-6 text-sm md:text-base leading-relaxed group-hover:text-slate-300 transition-colors duration-500">
                            {project.description.substring(0, 120)}...
                          </p>

                          {/* Tech Stack - Responsive Layout */}
                          <div className="flex flex-wrap gap-2 mb-4 md:mb-6">
                            {project.tech.slice(0, 3).map((tech, techIndex) => (
                              <motion.span
                                key={tech}
                                className="px-2 md:px-3 py-1 bg-slate-700/40 text-slate-300 rounded-lg text-xs md:text-sm font-medium border border-slate-600/40 group-hover:border-emerald-500/50 group-hover:text-emerald-300 transition-all duration-500"
                                whileHover={{ scale: 1.05 }}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 * techIndex + 0.3 }}
                              >
                                {tech}
                              </motion.span>
                            ))}
                            {project.tech.length > 3 && (
                              <span className="px-2 md:px-3 py-1 bg-slate-600/40 text-slate-400 rounded-lg text-xs md:text-sm font-medium">
                                +{project.tech.length - 3}
                              </span>
                            )}
                          </div>

                          {/* Enhanced CTA Button */}
                          <motion.div
                            className={`flex items-center ${
                              // Mobile: always left, Desktop: alternating
                              'justify-start md:' + (isEven ? 'justify-start' : 'justify-end')
                            } group-hover:scale-105 transition-transform duration-300`}
                            whileHover={{ x: isEven ? 5 : -5 }}
                          >
                            <div className="flex items-center space-x-2 md:space-x-3 px-4 md:px-6 py-2 md:py-3 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/40 rounded-full backdrop-blur-sm group-hover:from-emerald-500/30 group-hover:to-teal-500/30 group-hover:border-emerald-400/60 transition-all duration-500">
                              <span className="text-emerald-300 font-semibold text-sm md:text-base">
                                View Details
                              </span>
                              <motion.div
                                className="w-4 h-4 md:w-6 md:h-6 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full flex items-center justify-center"
                                whileHover={{ scale: 1.2, rotate: 180 }}
                                transition={{ duration: 0.3 }}
                              >
                                <svg className="w-2 h-2 md:w-3 md:h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                              </motion.div>
                            </div>
                          </motion.div>
                        </div>

                        {/* Decorative Corner Elements */}
                        <div className={`absolute top-0 ${isEven ? 'right-0' : 'left-0'} w-24 h-24 bg-gradient-to-${isEven ? 'bl' : 'br'} from-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700`}></div>
                        <div className={`absolute bottom-0 ${isEven ? 'left-0' : 'right-0'} w-16 h-16 bg-gradient-to-${isEven ? 'tr' : 'tl'} from-teal-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700`}></div>
                      </div>
                    </motion.div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {isModalOpen && selectedProject && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeProjectModal}
          >
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            {/* Modal Content */}
            <motion.div
              className="relative bg-gradient-to-br from-slate-800/95 via-slate-700/95 to-slate-800/95 backdrop-blur-xl rounded-3xl border border-slate-600/50 shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 50 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <motion.button
                className="absolute top-6 right-6 w-10 h-10 bg-slate-700/50 hover:bg-slate-600/50 rounded-full flex items-center justify-center text-slate-300 hover:text-white transition-all duration-200 z-10"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={closeProjectModal}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </motion.button>

              {/* Modal Header */}
              <div className="relative p-8 pb-6">
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-emerald-500/10 to-transparent rounded-full blur-2xl"></div>

                <motion.h2
                  className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  {selectedProject.name}
                </motion.h2>

                <motion.div
                  className="flex flex-wrap gap-2 mb-6"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  {selectedProject.tech.map((tech, index) => (
                    <motion.span
                      key={tech}
                      className="px-3 py-1 bg-slate-700/50 text-slate-300 rounded-full text-sm font-medium border border-slate-600/50"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.3 + index * 0.05 }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </motion.div>
              </div>

              {/* Modal Body */}
              <div className="px-8 pb-8">
                <motion.div
                  className="prose prose-slate prose-invert max-w-none"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">Project Overview</h3>
                  <p className="text-slate-300 leading-relaxed mb-6">
                    {selectedProject.description}
                  </p>

                  <h3 className="text-xl font-semibold text-slate-200 mb-4">Key Features</h3>
                  <div className="grid md:grid-cols-2 gap-4 mb-6">
                    {[
                      "Modern Architecture",
                      "Responsive Design",
                      "Performance Optimized",
                      "Scalable Solution",
                      "User-Friendly Interface",
                      "Cross-Platform Compatible"
                    ].map((feature, index) => (
                      <motion.div
                        key={feature}
                        className="flex items-center space-x-3 p-3 bg-slate-700/30 rounded-lg border border-slate-600/30"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 + index * 0.1 }}
                      >
                        <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                        <span className="text-slate-300">{feature}</span>
                      </motion.div>
                    ))}
                  </div>

                  <h3 className="text-xl font-semibold text-slate-200 mb-4">Technology Stack</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                    {selectedProject.tech.map((tech, index) => (
                      <motion.div
                        key={tech}
                        className="p-3 bg-gradient-to-br from-slate-700/40 to-slate-800/40 rounded-lg border border-slate-600/30 text-center"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.5 + index * 0.05 }}
                        whileHover={{ scale: 1.05 }}
                      >
                        <span className="text-slate-300 font-medium">{tech}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Skills Section - Creative Design */}
      <section id="skills" className="relative py-32 overflow-hidden">
        {/* Dynamic Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"></div>

        {/* Animated Background Elements */}
        <motion.div
          className="absolute top-20 left-20 w-64 h-64 bg-gradient-to-r from-emerald-500/5 to-teal-500/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.4, 1],
            opacity: [0.3, 0.6, 0.3],
            rotate: [0, 180, 360]
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-cyan-500/5 to-blue-500/5 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.5, 0.2],
            rotate: [360, 180, 0]
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 5
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="inline-block mb-6"
            >
              <span className="px-6 py-3 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/30 rounded-full text-emerald-300 text-sm font-medium backdrop-blur-sm">
                ⚡ Technical Arsenal
              </span>
            </motion.div>

            <motion.h2
              className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
                Skills & Expertise
              </span>
            </motion.h2>

            <motion.p
              className="text-lg md:text-xl text-slate-300 max-w-4xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              viewport={{ once: true }}
            >
              Mastering cutting-edge technologies and frameworks to build exceptional digital experiences
            </motion.p>
          </motion.div>

          {/* Skills Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {skillCategories.map((category, index) => (
              <motion.div
                key={category.id}
                className="relative group"
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
              >
                {/* Skill Category Card */}
                <div className="relative bg-gradient-to-br from-slate-800/90 via-slate-700/80 to-slate-800/90 backdrop-blur-xl rounded-2xl p-6 md:p-8 border border-slate-600/40 shadow-2xl overflow-hidden">
                  {/* Animated Background Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 via-teal-500/0 to-cyan-500/0 group-hover:from-emerald-500/10 group-hover:via-teal-500/10 group-hover:to-cyan-500/10 transition-all duration-700 rounded-2xl"></div>

                  {/* Floating Background Elements */}
                  <motion.div
                    className="absolute top-4 right-4 w-16 h-16 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 rounded-full blur-xl"
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.3, 0.6, 0.3]
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      delay: index * 0.5
                    }}
                  />

                  {/* Category Header */}
                  <div className="relative z-10 flex items-center mb-6">
                    <motion.div
                      className="w-14 h-14 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center text-2xl mr-4 shadow-lg shadow-emerald-500/25"
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                    >
                      {category.icon}
                    </motion.div>
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold text-slate-100 group-hover:text-emerald-300 transition-colors duration-500">
                        {category.name}
                      </h3>
                      <p className="text-sm text-slate-400 group-hover:text-slate-300 transition-colors duration-500">
                        {category.description}
                      </p>
                    </div>
                  </div>

                  {/* Skills with Creative Progress */}
                  <div className="relative z-10 space-y-5">
                    {getSkillsByCategory(category.id).slice(0, 4).map((skill, skillIndex) => (
                      <motion.div
                        key={skill.id}
                        className="group/skill"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + index * 0.1 + skillIndex * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-sm md:text-base font-medium text-slate-300 group-hover/skill:text-emerald-300 transition-colors duration-300">
                            {skill.name}
                          </span>
                          <span className="text-xs text-slate-400 font-bold bg-slate-700/50 px-2 py-1 rounded-full">
                            {skill.proficiency}/10
                          </span>
                        </div>

                        {/* Creative Dot Progress */}
                        <div className="relative">
                          <div className="flex space-x-1.5">
                            {[...Array(10)].map((_, dotIndex) => (
                              <motion.div
                                key={dotIndex}
                                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                                  dotIndex < skill.proficiency
                                    ? 'bg-gradient-to-r from-emerald-400 to-teal-400 shadow-lg shadow-emerald-500/25'
                                    : 'bg-slate-600 group-hover/skill:bg-slate-500'
                                }`}
                                initial={{ scale: 0, opacity: 0 }}
                                whileInView={{ scale: 1, opacity: 1 }}
                                transition={{
                                  delay: 0.8 + index * 0.1 + skillIndex * 0.1 + dotIndex * 0.05,
                                  duration: 0.3
                                }}
                                viewport={{ once: true }}
                                whileHover={{ scale: 1.4, y: -2 }}
                              />
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Floating Particles */}
                  <motion.div
                    className="absolute top-6 right-6 w-2 h-2 bg-emerald-400/60 rounded-full"
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.6, 1, 0.6]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: index * 0.5
                    }}
                  />
                  <motion.div
                    className="absolute bottom-8 left-8 w-1.5 h-1.5 bg-teal-400/60 rounded-full"
                    animate={{
                      scale: [1, 1.3, 1],
                      opacity: [0.4, 0.8, 0.4]
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      delay: index * 0.7 + 1
                    }}
                  />

                  {/* Corner Accent */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-tr-2xl"></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section - Creative Design */}
      <section id="experience" className="relative py-32 overflow-hidden">
        {/* Dynamic Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"></div>

        {/* Animated Background Elements */}
        <motion.div
          className="absolute top-32 right-20 w-72 h-72 bg-gradient-to-r from-emerald-500/5 to-teal-500/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.6, 0.3],
            x: [0, 50, 0]
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-32 left-20 w-96 h-96 bg-gradient-to-r from-cyan-500/5 to-blue-500/5 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.5, 0.2],
            y: [0, -30, 0]
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 4
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="inline-block mb-6"
            >
              <span className="px-6 py-3 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/30 rounded-full text-emerald-300 text-sm font-medium backdrop-blur-sm">
                💼 Career Journey
              </span>
            </motion.div>

            <motion.h2
              className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
                Professional Experience
              </span>
            </motion.h2>

            <motion.p
              className="text-lg md:text-xl text-slate-300 max-w-4xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              viewport={{ once: true }}
            >
              A progressive journey through diverse roles, building expertise in full-stack development
              and delivering impactful solutions across various industries
            </motion.p>
          </motion.div>

          {/* Experience Timeline */}
          <div className="relative max-w-6xl mx-auto">
            {/* Mobile: Simple Layout */}
            <div className="block md:hidden">
              {experience.map((exp, index) => (
                <motion.div
                  key={exp.id}
                  className="relative mb-12 last:mb-0"
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  {/* Mobile Timeline */}
                  <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-emerald-400 to-teal-400 opacity-30"></div>

                  {/* Mobile Node */}
                  <div className="absolute left-4 top-6 w-5 h-5 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full border-2 border-slate-900 z-10"></div>

                  {/* Mobile Card */}
                  <div className="ml-16">
                    <div className="bg-gradient-to-br from-slate-800/90 via-slate-700/80 to-slate-800/90 backdrop-blur-xl rounded-xl p-6 border border-slate-600/40 shadow-xl">
                      {/* Mobile Badge */}
                      <div className="mb-4">
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                          exp.type === 'internship'
                            ? 'bg-purple-500/20 border border-purple-500/40 text-purple-300'
                            : exp.type === 'freelance'
                            ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-300'
                            : 'bg-blue-500/20 border border-blue-500/40 text-blue-300'
                        }`}>
                          {exp.type === 'internship' ? '🎓 Internship' :
                           exp.type === 'freelance' ? '💼 Freelance' :
                           '🏢 Full-time'}
                        </span>
                      </div>

                      {/* Mobile Content */}
                      <h3 className="text-lg font-bold text-slate-100 mb-1">{exp.title}</h3>
                      <p className="text-emerald-400 font-semibold mb-2">{exp.company}</p>
                      <div className="text-sm text-slate-400 mb-4">
                        <p>{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</p>
                        <p>{exp.location}</p>
                      </div>

                      <p className="text-slate-300 text-sm mb-4 leading-relaxed">{exp.description}</p>

                      {/* Mobile Technologies */}
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.slice(0, 6).map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-1 bg-slate-700/50 text-slate-300 rounded text-xs border border-slate-600/50"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Desktop: Advanced Timeline Layout */}
            <div className="hidden md:block relative">
              {/* Central Timeline Line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-emerald-400 via-teal-400 to-cyan-400 rounded-full opacity-30"></div>

              {/* Desktop Experience Cards */}
              <div className="space-y-20">
                {experience.map((exp, index) => {
                  const isLeft = index % 2 === 0;
                  return (
                    <motion.div
                      key={exp.id}
                      className="relative"
                      initial={{
                        opacity: 0,
                        x: isLeft ? -100 : 100,
                        scale: 0.9
                      }}
                      whileInView={{
                        opacity: 1,
                        x: 0,
                        scale: 1
                      }}
                      transition={{
                        duration: 0.8,
                        delay: index * 0.2,
                        ease: "easeOut"
                      }}
                      viewport={{ once: true }}
                    >
                      {/* Timeline Node */}
                      <motion.div
                        className="absolute left-1/2 top-8 transform -translate-x-1/2 z-20"
                        whileHover={{ scale: 1.2 }}
                      >
                        <div className="w-6 h-6 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full border-4 border-slate-900 shadow-lg shadow-emerald-500/25">
                          <motion.div
                            className="w-full h-full bg-gradient-to-r from-emerald-300 to-teal-300 rounded-full"
                            animate={{
                              scale: [1, 1.2, 1],
                              opacity: [0.8, 1, 0.8]
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              delay: index * 0.5
                            }}
                          />
                        </div>
                      </motion.div>

                      {/* Connection Line */}
                      <div className={`absolute top-8 ${isLeft ? 'right-1/2 mr-3' : 'left-1/2 ml-3'} w-8 h-px bg-gradient-to-${isLeft ? 'l' : 'r'} from-emerald-400/50 to-transparent`}></div>

                      {/* Desktop Experience Card */}
                      <motion.div
                        className={`${isLeft ? 'pr-8 mr-1/2' : 'pl-8 ml-1/2'} max-w-lg ${isLeft ? 'ml-auto' : 'mr-auto'}`}
                        whileHover={{
                          scale: 1.02,
                          y: -5
                        }}
                      >
                        {/* Desktop Card Container */}
                        <div className="relative bg-gradient-to-br from-slate-800/90 via-slate-700/80 to-slate-800/90 backdrop-blur-xl rounded-2xl overflow-hidden border border-slate-600/40 shadow-2xl group">
                          {/* Animated Background Gradient */}
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 via-teal-500/0 to-cyan-500/0 group-hover:from-emerald-500/10 group-hover:via-teal-500/10 group-hover:to-cyan-500/10 transition-all duration-700"
                          />

                          {/* Experience Type Badge */}
                          <div className={`absolute top-6 ${isLeft ? 'left-6' : 'right-6'} z-20`}>
                            <motion.div
                              className={`px-4 py-2 rounded-full text-xs font-semibold border backdrop-blur-sm ${
                                exp.type === 'internship'
                                  ? 'bg-gradient-to-r from-purple-500/20 to-pink-500/20 border-purple-500/40 text-purple-300'
                                  : exp.type === 'freelance'
                                  ? 'bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border-emerald-500/40 text-emerald-300'
                                  : 'bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border-blue-500/40 text-blue-300'
                              }`}
                              whileHover={{ scale: 1.05 }}
                            >
                              {exp.type === 'internship' ? '🎓 Internship' :
                               exp.type === 'freelance' ? '💼 Freelance' :
                               '🏢 Full-time'}
                            </motion.div>
                          </div>

                          {/* Card Content */}
                          <div className="relative z-10 p-8">
                            {/* Header */}
                            <div className="mb-6">
                              <motion.h3
                                className="text-2xl font-bold text-slate-100 group-hover:text-emerald-300 transition-colors duration-500 mb-2"
                                whileHover={{ x: isLeft ? 5 : -5 }}
                              >
                                {exp.title}
                              </motion.h3>

                              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2">
                                <motion.p
                                  className="text-lg font-semibold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent"
                                  whileHover={{ scale: 1.02 }}
                                >
                                  {exp.company}
                                </motion.p>

                                <div className="text-sm text-slate-400">
                                  <p className="font-medium">
                                    {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                                  </p>
                                  <p className="text-xs">{exp.location}</p>
                                </div>
                              </div>
                            </div>

                            {/* Description */}
                            <motion.p
                              className="text-slate-300 mb-6 leading-relaxed group-hover:text-slate-200 transition-colors duration-500"
                              initial={{ opacity: 0 }}
                              whileInView={{ opacity: 1 }}
                              transition={{ delay: 0.3 + index * 0.1 }}
                              viewport={{ once: true }}
                            >
                              {exp.description}
                            </motion.p>

                            {/* Key Achievements */}
                            {exp.achievements && exp.achievements.length > 0 && (
                              <motion.div
                                className="mb-6"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 + index * 0.1 }}
                                viewport={{ once: true }}
                              >
                                <h4 className="text-sm font-semibold text-emerald-300 mb-3">Key Achievements</h4>
                                <div className="space-y-2">
                                  {exp.achievements.slice(0, 3).map((achievement, achIndex) => (
                                    <motion.div
                                      key={achIndex}
                                      className="flex items-start space-x-2"
                                      initial={{ opacity: 0, x: -10 }}
                                      whileInView={{ opacity: 1, x: 0 }}
                                      transition={{ delay: 0.7 + index * 0.1 + achIndex * 0.1 }}
                                      viewport={{ once: true }}
                                    >
                                      <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full mt-2 flex-shrink-0"></div>
                                      <p className="text-sm text-slate-400 group-hover:text-slate-300 transition-colors duration-300">
                                        {achievement}
                                      </p>
                                    </motion.div>
                                  ))}
                                </div>
                              </motion.div>
                            )}

                            {/* Technologies */}
                            <motion.div
                              initial={{ opacity: 0, y: 20 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.6 + index * 0.1 }}
                              viewport={{ once: true }}
                            >
                              <h4 className="text-sm font-semibold text-slate-300 mb-3">Technologies Used</h4>
                              <div className="flex flex-wrap gap-2">
                                {exp.technologies.map((tech, techIndex) => (
                                  <motion.span
                                    key={tech}
                                    className="px-3 py-1 bg-slate-700/50 text-slate-300 rounded-lg text-xs font-medium border border-slate-600/50 group-hover:border-emerald-500/50 group-hover:text-emerald-300 transition-all duration-500"
                                    whileHover={{ scale: 1.05, y: -2 }}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.8 + index * 0.1 + techIndex * 0.05 }}
                                    viewport={{ once: true }}
                                  >
                                    {tech}
                                  </motion.span>
                                ))}
                              </div>
                            </motion.div>
                          </div>

                          {/* Floating Particles */}
                          <motion.div
                            className="absolute top-4 right-4 w-2 h-2 bg-emerald-400/60 rounded-full"
                            animate={{
                              scale: [1, 1.5, 1],
                              opacity: [0.6, 1, 0.6]
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              delay: index * 0.5
                            }}
                          />
                          <motion.div
                            className="absolute bottom-6 left-6 w-1.5 h-1.5 bg-teal-400/60 rounded-full"
                            animate={{
                              scale: [1, 1.3, 1],
                              opacity: [0.4, 0.8, 0.4]
                            }}
                            transition={{
                              duration: 3,
                              repeat: Infinity,
                              delay: index * 0.7 + 1
                            }}
                          />

                          {/* Corner Accent */}
                          <div className={`absolute top-0 ${isLeft ? 'right-0' : 'left-0'} w-20 h-20 bg-gradient-to-${isLeft ? 'bl' : 'br'} from-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700`}></div>
                        </div>
                      </motion.div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Let's Work Together - Creative Contact Section */}
      <section id="contact" className="relative py-32 overflow-hidden">
        {/* Dynamic Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"></div>

        {/* Animated Background Elements */}
        <motion.div
          className="absolute top-20 left-20 w-80 h-80 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.4, 1],
            opacity: [0.3, 0.7, 0.3],
            rotate: [0, 180, 360]
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1.3, 1, 1.3],
            opacity: [0.2, 0.6, 0.2],
            rotate: [360, 180, 0]
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 5
          }}
        />

        {/* Floating Particles */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-emerald-400/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.3, 1, 0.3],
              scale: [1, 1.5, 1]
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: "easeInOut"
            }}
          />
        ))}

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="inline-block mb-6"
            >
              <span className="px-6 py-3 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/30 rounded-full text-emerald-300 text-sm font-medium backdrop-blur-sm">
                🚀 Ready to Collaborate
              </span>
            </motion.div>

            <motion.h2
              className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
                Let's Work Together
              </span>
            </motion.h2>

            <motion.p
              className="text-lg md:text-xl text-slate-300 max-w-4xl mx-auto leading-relaxed mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              viewport={{ once: true }}
            >
              Ready to transform your ideas into reality? Whether you need a powerful web application,
              a robust desktop solution, or a complete digital transformation, I'm here to help you
              build something extraordinary. Let's create the future together! ✨
            </motion.p>
          </motion.div>

          {/* Contact Methods Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-16">
            {/* Email Contact */}
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group"
            >
              <motion.a
                href={`mailto:${personalInfo.email}`}
                className="block relative bg-gradient-to-br from-slate-800/90 via-slate-700/80 to-slate-800/90 backdrop-blur-xl rounded-2xl p-8 border border-slate-600/40 shadow-2xl overflow-hidden"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Animated Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 to-teal-500/0 group-hover:from-emerald-500/10 group-hover:to-teal-500/10 transition-all duration-700"></div>

                {/* Icon */}
                <motion.div
                  className="relative z-10 w-16 h-16 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center text-3xl mb-6 mx-auto shadow-lg shadow-emerald-500/25"
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                >
                  📧
                </motion.div>

                <div className="relative z-10 text-center">
                  <h3 className="text-xl font-bold text-slate-100 group-hover:text-emerald-300 transition-colors duration-500 mb-2">
                    Send Email
                  </h3>
                  <p className="text-slate-400 group-hover:text-slate-300 transition-colors duration-500 text-sm mb-4">
                    Drop me a line for project discussions
                  </p>
                  <p className="text-emerald-400 font-medium text-sm break-all">
                    {personalInfo.email}
                  </p>
                </div>

                {/* Floating Particle */}
                <motion.div
                  className="absolute top-4 right-4 w-2 h-2 bg-emerald-400/60 rounded-full"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.6, 1, 0.6]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity
                  }}
                />
              </motion.a>
            </motion.div>

            {/* GitHub Contact */}
            {personalInfo.github && (
              <motion.div
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group"
              >
                <motion.a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block relative bg-gradient-to-br from-slate-800/90 via-slate-700/80 to-slate-800/90 backdrop-blur-xl rounded-2xl p-8 border border-slate-600/40 shadow-2xl overflow-hidden"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {/* Animated Background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 to-pink-500/0 group-hover:from-purple-500/10 group-hover:to-pink-500/10 transition-all duration-700"></div>

                  {/* Icon */}
                  <motion.div
                    className="relative z-10 w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center text-3xl mb-6 mx-auto shadow-lg shadow-purple-500/25"
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  >
                    🐙
                  </motion.div>

                  <div className="relative z-10 text-center">
                    <h3 className="text-xl font-bold text-slate-100 group-hover:text-purple-300 transition-colors duration-500 mb-2">
                      GitHub
                    </h3>
                    <p className="text-slate-400 group-hover:text-slate-300 transition-colors duration-500 text-sm mb-4">
                      Explore my code repositories
                    </p>
                    <p className="text-purple-400 font-medium text-sm">
                      @mohammed-reda-elakhal
                    </p>
                  </div>

                  {/* Floating Particle */}
                  <motion.div
                    className="absolute top-4 right-4 w-2 h-2 bg-purple-400/60 rounded-full"
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.6, 1, 0.6]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: 0.5
                    }}
                  />
                </motion.a>
              </motion.div>
            )}

            {/* LinkedIn Contact */}
            {personalInfo.linkedin && (
              <motion.div
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group"
              >
                <motion.a
                  href={`https://${personalInfo.linkedin}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block relative bg-gradient-to-br from-slate-800/90 via-slate-700/80 to-slate-800/90 backdrop-blur-xl rounded-2xl p-8 border border-slate-600/40 shadow-2xl overflow-hidden"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {/* Animated Background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-cyan-500/0 group-hover:from-blue-500/10 group-hover:to-cyan-500/10 transition-all duration-700"></div>

                  {/* Icon */}
                  <motion.div
                    className="relative z-10 w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center text-3xl mb-6 mx-auto shadow-lg shadow-blue-500/25"
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  >
                    💼
                  </motion.div>

                  <div className="relative z-10 text-center">
                    <h3 className="text-xl font-bold text-slate-100 group-hover:text-blue-300 transition-colors duration-500 mb-2">
                      LinkedIn
                    </h3>
                    <p className="text-slate-400 group-hover:text-slate-300 transition-colors duration-500 text-sm mb-4">
                      Connect professionally
                    </p>
                    <p className="text-blue-400 font-medium text-sm">
                      mohammed-reda-elakhal
                    </p>
                  </div>

                  {/* Floating Particle */}
                  <motion.div
                    className="absolute top-4 right-4 w-2 h-2 bg-blue-400/60 rounded-full"
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.6, 1, 0.6]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: 1
                    }}
                  />
                </motion.a>
              </motion.div>
            )}
          </div>

          {/* Creative Call-to-Action */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            {/* Availability Status */}
            <motion.div
              className="inline-flex items-center space-x-3 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/30 rounded-full px-6 py-3 mb-8 backdrop-blur-sm"
              animate={{
                scale: [1, 1.02, 1],
                boxShadow: [
                  "0 0 0 0 rgba(16, 185, 129, 0.4)",
                  "0 0 0 10px rgba(16, 185, 129, 0)",
                  "0 0 0 0 rgba(16, 185, 129, 0)"
                ]
              }}
              transition={{
                duration: 2,
                repeat: Infinity
              }}
            >
              <motion.div
                className="w-3 h-3 bg-emerald-400 rounded-full"
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [1, 0.7, 1]
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity
                }}
              />
              <span className="text-emerald-300 font-medium">Available for new projects</span>
            </motion.div>

            {/* Main CTA */}
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 1 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl md:text-3xl font-bold text-slate-100 mb-4">
                Have a project in mind?
              </h3>
              <p className="text-slate-300 max-w-2xl mx-auto mb-8">
                From concept to deployment, I'll help you build scalable, modern solutions
                that drive results and exceed expectations.
              </p>

              {/* Primary CTA Button */}
              <motion.a
                href={`mailto:${personalInfo.email}?subject=Project Collaboration&body=Hi Mohammed, I'd like to discuss a project with you.`}
                className="inline-flex items-center space-x-3 bg-gradient-to-r from-emerald-500 to-teal-500 px-8 py-4 rounded-2xl font-semibold text-white shadow-lg shadow-emerald-500/25 group relative overflow-hidden"
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 20px 40px rgba(16, 185, 129, 0.3)"
                }}
                whileTap={{ scale: 0.95 }}
              >
                {/* Button Background Animation */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-teal-400"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "0%" }}
                  transition={{ duration: 0.3 }}
                />

                <motion.span
                  className="relative z-10 text-2xl"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    repeatDelay: 3
                  }}
                >
                  🚀
                </motion.span>
                <span className="relative z-10 text-lg">Start Your Project</span>
                <motion.span
                  className="relative z-10 text-xl"
                  animate={{ x: [0, 5, 0] }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    repeatDelay: 2
                  }}
                >
                  →
                </motion.span>
              </motion.a>
            </motion.div>

            {/* Quick Stats */}
            <motion.div
              className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto mt-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              viewport={{ once: true }}
            >
              {[
                { icon: "⚡", label: "Fast Delivery", value: "24-48h" },
                { icon: "🎯", label: "Success Rate", value: "100%" },
                { icon: "🔧", label: "Technologies", value: "10+" },
                { icon: "🌟", label: "Client Rating", value: "5.0" }
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="text-center group"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.4 + index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                >
                  <motion.div
                    className="text-3xl mb-2"
                    animate={{
                      scale: [1, 1.1, 1],
                      rotate: [0, 5, -5, 0]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: index * 0.5
                    }}
                  >
                    {stat.icon}
                  </motion.div>
                  <div className="text-xl font-bold text-emerald-400 group-hover:text-emerald-300 transition-colors">
                    {stat.value}
                  </div>
                  <div className="text-sm text-slate-400 group-hover:text-slate-300 transition-colors">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-gray-400">
            © 2024 {personalInfo.name}. Built with Next.js, TypeScript, and Framer Motion.
          </p>
        </div>
      </footer>

      {/* Floating Bottom Navigation */}
      <FloatingNavbar activeSection={activeSection} />
    </div>
  );
};

export default ModernPortfolio;
