'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { projects } from '@/data/projects';

interface TerminalLine {
  type: 'input' | 'output' | 'error';
  content: string;
  id?: string;
  isStreaming?: boolean;
}

const Terminal = () => {
  const router = useRouter();
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<TerminalLine[]>([
    { type: 'output', content: 'Welcome to Mohamed\'s Interactive Portfolio Terminal!' },
    { type: 'output', content: 'Full-Stack Developer | Morocco | SaaS Solutions Expert' },
    { type: 'output', content: 'Type "help" to see available commands.' },
    { type: 'output', content: 'Type "portfolio" to see full portfolio.' },
    { type: 'output', content: '' },
  ]);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamingQueue, setStreamingQueue] = useState<string[]>([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [currentTypingLine, setCurrentTypingLine] = useState('');
  const [audioContext, setAudioContext] = useState<AudioContext | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [showSkipHint, setShowSkipHint] = useState(false);
  const [skipHintDelay, setSkipHintDelay] = useState(2500); // Configurable delay
  const inputRef = useRef<HTMLInputElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);
  const streamingTimeoutRef = useRef<NodeJS.Timeout | null>(null);


  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [history]);

  // Initialize audio context
  useEffect(() => {
    const initAudio = () => {
      try {
        const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
        setAudioContext(ctx);
      } catch (error) {
        console.warn('Audio context not available:', error);
      }
    };

    initAudio();

    return () => {
      if (audioContext) {
        audioContext.close();
      }
    };
  }, []);

  // Skip functionality event listeners
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (isStreaming && e.key !== 'Tab') {
        e.preventDefault();
        skipTypewriterAnimation();
      }
    };

    const handleClick = (e: MouseEvent) => {
      if (isStreaming) {
        e.preventDefault();
        skipTypewriterAnimation();
      }
    };

    if (isStreaming) {
      document.addEventListener('keydown', handleKeyPress);
      document.addEventListener('click', handleClick);
    }

    return () => {
      document.removeEventListener('keydown', handleKeyPress);
      document.removeEventListener('click', handleClick);
    };
  }, [isStreaming]);

  // Cleanup timeouts on unmount
  useEffect(() => {
    return () => {
      if (streamingTimeoutRef.current) {
        clearTimeout(streamingTimeoutRef.current);
      }
    };
  }, []);

  const addToHistory = (line: TerminalLine) => {
    setHistory(prev => [...prev, line]);
  };

  // Typing sound effect
  const playTypingSound = (char: string) => {
    if (isMuted || !audioContext || char === ' ' || char === '\t') return;

    try {
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      // Vary pitch based on character for more realistic sound
      const baseFreq = 800;
      const charCode = char.charCodeAt(0);
      const frequency = baseFreq + (charCode % 200) - 100;

      oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
      oscillator.type = 'square';

      // Quick click sound
      gainNode.gain.setValueAtTime(0.05, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.05);

      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.05);
    } catch (error) {
      console.warn('Audio playback failed:', error);
    }
  };

  // Skip typewriter animation function
  const skipTypewriterAnimation = () => {
    if (!isStreaming || streamingQueue.length === 0) return;

    console.log('Skip triggered:', {
      currentLineIndex,
      currentCharIndex,
      streamingQueueLength: streamingQueue.length,
      streamingQueue: streamingQueue
    });

    // Clear any pending timeouts
    if (streamingTimeoutRef.current) {
      clearTimeout(streamingTimeoutRef.current);
    }

    // Strategy: Remove any streaming lines and add all lines from the queue
    setHistory(prev => {
      // Remove any lines that are currently streaming
      const cleanHistory = prev.filter(line => !line.isStreaming);
      return cleanHistory;
    });

    // Add ALL lines from the streaming queue instantly
    streamingQueue.forEach(line => {
      addToHistory({ type: 'output', content: line });
    });

    // Reset streaming state
    setIsStreaming(false);
    setStreamingQueue([]);
    setCurrentLineIndex(0);
    setCurrentCharIndex(0);
    setCurrentTypingLine('');
    setShowSkipHint(false);

    // Add final empty line
    addToHistory({ type: 'output', content: '' });

    console.log('Skip completed - all lines should be visible');
  };

  // Main typewriter streaming function
  const startTypewriterAnimation = (lines: string[], delay: number = 40, hintDelay: number = skipHintDelay) => {
    if (lines.length === 0) return;

    setIsStreaming(true);
    setStreamingQueue(lines);
    setCurrentLineIndex(0);
    setCurrentCharIndex(0);
    setCurrentTypingLine('');
    setShowSkipHint(false);

    // Show skip hint after specified delay
    const skipHintTimer = setTimeout(() => {
      if (isStreaming) {
        setShowSkipHint(true);
      }
    }, hintDelay);

    let lineIndex = 0;
    let charIndex = 0;

    const typeNextCharacter = () => {
      // Check if all lines are complete
      if (lineIndex >= lines.length) {
        setIsStreaming(false);
        setStreamingQueue([]);
        setCurrentLineIndex(0);
        setCurrentCharIndex(0);
        setCurrentTypingLine('');
        setShowSkipHint(false);
        clearTimeout(skipHintTimer);
        addToHistory({ type: 'output', content: '' });
        return;
      }

      const currentLine = lines[lineIndex];
      setCurrentLineIndex(lineIndex);
      setCurrentCharIndex(charIndex);

      // If starting a new line, add it to history
      if (charIndex === 0) {
        const lineId = `typing-${Date.now()}-${lineIndex}`;
        addToHistory({
          type: 'output',
          content: '',
          id: lineId,
          isStreaming: true
        });
      }

      // Type the next character
      if (charIndex < currentLine.length) {
        const char = currentLine[charIndex];
        const partialText = currentLine.slice(0, charIndex + 1);

        // Play typing sound
        playTypingSound(char);

        // Update the current line in history
        setHistory(prev => {
          const newHistory = [...prev];
          for (let i = newHistory.length - 1; i >= 0; i--) {
            if (newHistory[i].isStreaming) {
              newHistory[i] = { ...newHistory[i], content: partialText };
              break;
            }
          }
          return newHistory;
        });

        setCurrentTypingLine(partialText);
        charIndex++;

        // Continue typing this line
        streamingTimeoutRef.current = setTimeout(typeNextCharacter, delay);
      } else {
        // Line complete, mark as finished and move to next
        setHistory(prev => {
          const newHistory = [...prev];
          for (let i = newHistory.length - 1; i >= 0; i--) {
            if (newHistory[i].isStreaming) {
              newHistory[i] = { ...newHistory[i], isStreaming: false };
              break;
            }
          }
          return newHistory;
        });

        lineIndex++;
        charIndex = 0;

        // Small pause between lines
        streamingTimeoutRef.current = setTimeout(typeNextCharacter, 100);
      }
    };

    // Start the animation
    typeNextCharacter();
  };



  const executeCommand = (command: string) => {
    const trimmedCommand = command.trim().toLowerCase();
    
    addToHistory({ type: 'input', content: `$ ${command}` });

    switch (trimmedCommand) {
      case 'help':
        startTypewriterAnimation([
          '📚 Available Commands & Navigation Guide',
          '═══════════════════════════════════════════════════════════',
          '',
          '🔧 Core Commands:',
          '   help       - Show this help message',
          '   about      - Learn about my journey & background',
          '   projects   - View my projects portfolio overview',
          '   skills     - See my technical skills & expertise',
          '   contact    - Get my contact information',
          '   cv         - View/download my CV',
          '   portfolio  - Open modern interactive portfolio',
          '   clear      - Clear the terminal screen',
          '',
          '📂 Project Navigation:',
          '   1-9        - View detailed info for specific project',
          '   Example: Type "1" after "projects" to see project #1',
          '',
          '💡 Usage Tips:',
          '   • Commands are case-insensitive',
          '   • Use project numbers for detailed project views',
          '   • Type "projects" first to see available project numbers',
          '',
          '🚀 Start exploring with any command above!'
        ], 35, 2000); // Fast skip hint for quick reference
        break;

      case 'about':
        startTypewriterAnimation([
          '👨‍💻 About Mohamed - Full-Stack Developer Journey',
          '═══════════════════════════════════════════════════════════',
          '',
          '🌟 Introduction:',
          '   Hi! I\'m Mohamed, a passionate software developer from Morocco',
          '   with a comprehensive journey through the world of computer science.',
          '   I specialize in building robust, scalable digital solutions.',
          '',
          '🚀 Career Timeline & Evolution:',
          '',
          '   📚 Foundation Phase (Programming Fundamentals)',
          '   ├─ Mastered C programming and algorithmic thinking',
          '   ├─ Deep dive into data structures and problem-solving',
          '   └─ Built strong computational foundation',
          '',
          '   🗄️  Database Architecture Phase',
          '   ├─ Specialized in Merise methodology for system design',
          '   ├─ Advanced SQL and MySQL database management',
          '   └─ Learned enterprise-level data modeling',
          '',
          '   🖥️  Desktop Development Phase',
          '   ├─ Transitioned to C# and .NET Framework',
          '   ├─ Mastered Windows application development',
          '   └─ Built comprehensive desktop solutions',
          '',
          '   🌐 Web Technologies Phase',
          '   ├─ Evolved into modern web development stack',
          '   ├─ HTML5, CSS3, and JavaScript ES6+',
          '   └─ Responsive design and user experience focus',
          '',
          '   ⚡ Full-Stack Mastery Phase',
          '   ├─ Advanced React.js component architecture',
          '   ├─ Node.js and Express.js backend development',
          '   ├─ MongoDB and NoSQL database design',
          '   └─ Complete end-to-end solution development',
          '',
          '💼 Key Project Highlights:',
          '   🔧 Downtime Monitoring System (C# + SQL Server)',
          '      └─ Enterprise-grade system monitoring solution',
          '   📦 Full-Stack Delivery Application (MERN Stack)',
          '      └─ Complete logistics and delivery management platform',
          '   🏢 Multiple SaaS Solutions',
          '      └─ Scalable software-as-a-service applications',
          '',
          '🎯 Current Focus & Expertise:',
          '   • Full-stack web application development',
          '   • SaaS architecture and scalable solutions',
          '   • Database design and optimization',
          '   • System monitoring and performance analysis',
          '   • Modern JavaScript frameworks and libraries',
          '',
          '🌍 Based in Morocco | Available for global collaboration',
          '💡 Always learning, always building, always innovating!'
        ], 45, 2500); // Medium skip hint for personal story
        break;

      case 'projects':
        startTypewriterAnimation([
          '📂 Mohamed\'s Project Portfolio - Overview',
          '═══════════════════════════════════════════════════════════',
          '',
          '🎯 Featured Projects Collection:',
          '   Browse through my key development projects and solutions.',
          '   Each project demonstrates different aspects of my expertise.',
          '',
          '📋 Project List:',
          ...projects.map((project, index) =>
            `   ${index + 1}. 📁 ${project.name}`
          ),
          '',
          '🔍 How to Explore:',
          '   • Type a project number (1-' + projects.length + ') to view detailed information',
          '   • Example: Type "1" to see details for the first project',
          '   • Each project includes tech stack, description, and links',
          '',
          '💡 Navigation Tip:',
          '   Use the project numbers above to dive deeper into any',
          '   project that interests you. Happy exploring! 🚀'
        ], 18, 3000); // Longer delay for project showcase
        break;

      case 'skills':
        startTypewriterAnimation([
          '�️  Mohamed\'s Technical Skills & Expertise Portfolio',
          '═══════════════════════════════════════════════════════════',
          '',
          '📋 Skills Overview:',
          '   Comprehensive full-stack development capabilities with',
          '   expertise spanning multiple programming paradigms and',
          '   modern technology stacks for scalable solutions.',
          '',
          '🔤 Programming Languages & Core Technologies:',
          '   ┌─────────────────────────────────────────────────────┐',
          '   │ Language        │ Proficiency │ Primary Use Case    │',
          '   ├─────────────────────────────────────────────────────┤',
          '   │ C               │ ████████░░  │ Algorithms & Logic  │',
          '   │ C#              │ █████████░  │ Desktop & Enterprise│',
          '   │ JavaScript      │ ██████████  │ Web Development     │',
          '   │ TypeScript      │ ████████░░  │ Type-safe Apps      │',
          '   └─────────────────────────────────────────────────────┘',
          '',
          '🎨 Frontend Development Stack:',
          '   ├─ 🌐 Core Web Technologies',
          '   │  ├─ HTML5 ████████████ (Semantic markup, accessibility)',
          '   │  ├─ CSS3  ████████████ (Flexbox, Grid, animations)',
          '   │  └─ Responsive Design ██████████ (Mobile-first approach)',
          '   │',
          '   ├─ ⚛️  JavaScript Frameworks & Libraries',
          '   │  ├─ React.js ██████████ (Hooks, Context, Components)',
          '   │  ├─ Next.js  █████████░ (SSR, SSG, API routes)',
          '   │  └─ State Management ████████░░ (Redux, Context API)',
          '   │',
          '   └─ 🎨 Styling & UI Frameworks',
          '      ├─ Tailwind CSS ██████████ (Utility-first styling)',
          '      ├─ CSS Modules ████████░░ (Component-scoped styles)',
          '      └─ UI Libraries ███████░░░ (Material-UI, Chakra)',
          '',
          '⚙️  Backend Development & Server Technologies:',
          '   ├─ 🟢 Node.js Ecosystem',
          '   │  ├─ Node.js Runtime ██████████ (Event-driven architecture)',
          '   │  ├─ Express.js ██████████ (RESTful APIs, middleware)',
          '   │  └─ NPM Ecosystem ████████░░ (Package management)',
          '   │',
          '   ├─ 🔗 API Development',
          '   │  ├─ REST APIs ██████████ (CRUD operations, authentication)',
          '   │  ├─ GraphQL ██████░░░░ (Query optimization)',
          '   │  └─ API Security ████████░░ (JWT, OAuth, validation)',
          '   │',
          '   └─ 🏗️  Architecture Patterns',
          '      ├─ MVC Pattern ████████░░ (Model-View-Controller)',
          '      ├─ Microservices ██████░░░░ (Distributed systems)',
          '      └─ Serverless █████░░░░░ (Cloud functions)',
          '',
          '🗄️  Database Technologies & Data Management:',
          '   ├─ 📊 Relational Databases',
          '   │  ├─ MySQL ██████████ (Complex queries, optimization)',
          '   │  ├─ SQL Server ████████░░ (Enterprise solutions)',
          '   │  └─ PostgreSQL ██████░░░░ (Advanced features)',
          '   │',
          '   ├─ 🍃 NoSQL Databases',
          '   │  ├─ MongoDB ██████████ (Document-based, aggregation)',
          '   │  ├─ Redis ██████░░░░ (Caching, session storage)',
          '   │  └─ Firebase ███████░░░ (Real-time, authentication)',
          '   │',
          '   └─ 📐 Database Design',
          '      ├─ Merise Methodology ████████░░ (System analysis)',
          '      ├─ Schema Design ██████████ (Normalization, indexing)',
          '      └─ Query Optimization ████████░░ (Performance tuning)',
          '',
          '🚀 Development Methodologies & Best Practices:',
          '   ├─ 🏗️  Software Architecture',
          '   │  ├─ Full-stack Development ██████████',
          '   │  ├─ SaaS Architecture ████████░░',
          '   │  └─ Component-based Design ██████████',
          '   │',
          '   ├─ 🔧 Development Tools & Workflow',
          '   │  ├─ Git Version Control ██████████',
          '   │  ├─ VS Code / IDEs ██████████',
          '   │  └─ Package Managers ████████░░',
          '   │',
          '   └─ 📈 Performance & Monitoring',
          '      ├─ System Monitoring ████████░░',
          '      ├─ Performance Analysis ███████░░░',
          '      └─ Database Optimization ████████░░',
          '',
          '🎯 Specialization Areas:',
          '   • 🌐 Full-stack Web Application Development',
          '   • 🏢 SaaS Solutions & Cloud Architecture',
          '   • 📊 Database Design & Performance Optimization',
          '   • 🔍 System Monitoring & Analytics',
          '   • 🚀 Modern JavaScript Ecosystem',
          '   • 🎨 Responsive UI/UX Implementation',
          '',
          '📈 Continuous Learning & Growth:',
          '   Always exploring new technologies and best practices',
          '   to deliver cutting-edge, scalable solutions! 🌟'
        ], 40, 3500); // Longest delay for detailed skills
        break;

      case 'contact':
        startTypewriterAnimation([
          '📞 Contact Information:',
          '  📧 Email: mohamed.dev@example.com',
          '  🐙 GitHub: https://github.com/mohamed-dev',
          '  💼 LinkedIn: https://linkedin.com/in/mohamed-developer',
          '  📍 Location: Morocco',
          '',
          '🚀 Available for:',
          '  • Full-stack Development Projects',
          '  • SaaS Solutions Development',
          '  • Database Design & Optimization',
          '  • Technical Consulting'
        ], 40, 2800); // Medium-long delay for contact info
        break;

      case 'cv':
        startTypewriterAnimation([
          '📄 CV Information:',
          '  📋 View CV: /cv.png',
          '  💼 Full-Stack Developer with expertise in:',
          '     • C# Desktop Applications',
          '     • React.js & Node.js Web Development',
          '     • Database Design & Management',
          '     • SaaS Solutions Architecture',
          '',
          '  🔄 Opening CV in new tab...'
        ], 30, 2200); // Quick skip for CV info
        setTimeout(() => {
          window.open('/cv.png', '_blank');
        }, 2000);
        break;

      case 'portfolio':
        startTypewriterAnimation([
          '🚀 Opening Modern Portfolio Interface...',
          '✨ Loading interactive experience...',
          '🎨 Preparing visual showcase...',
          '',
          '🔄 Redirecting to modern portfolio view...'
        ], 40, 1500);
        setTimeout(() => {
          router.push('/portfolio');
        }, 2500);
        break;

      case 'clear':
        setHistory([
          { type: 'output', content: 'Welcome to Mohamed\'s Interactive Portfolio Terminal!' },
          { type: 'output', content: 'Full-Stack Developer | Morocco | SaaS Solutions Expert' },
          { type: 'output', content: 'Type "help" to see available commands.' },
          { type: 'output', content: '' },
        ]);
        break;

      case 'test-skip':
        // Test command to verify skip functionality preserves all content
        startTypewriterAnimation([
          'Line 1: This is the first line of test content',
          'Line 2: This is the second line with more text',
          'Line 3: Third line to verify content preservation',
          'Line 4: Fourth line should appear when skipped',
          'Line 5: Final line to confirm all content is displayed',
          '',
          'All lines above should be visible after skip!'
        ], 50, 1000); // 1 second delay for quick testing
        break;

      // Project detail views (1-9)
      case '1':
      case '2':
      case '3':
      case '4':
      case '5':
      case '6':
      case '7':
      case '8':
      case '9':
        const projectIndex = parseInt(trimmedCommand) - 1;
        if (projectIndex >= 0 && projectIndex < projects.length) {
          const project = projects[projectIndex];
          startTypewriterAnimation([
            `📁 Project #${projectIndex + 1}: ${project.name}`,
            '═══════════════════════════════════════════════════════════',
            '',
            '📋 Project Overview:',
            `   ${project.description}`,
            '',
            '🛠️  Technology Stack:',
            ...project.tech.map(tech => `   • ${tech}`),
            '',
            ...(project.link ? [
              '🔗 Project Links:',
              `   • Live Demo/Repository: ${project.link}`,
              ''
            ] : []),
            '🎯 Key Features & Highlights:',
            '   • Full-stack development implementation',
            '   • Modern technology integration',
            '   • Scalable architecture design',
            '   • User-focused experience',
            '',
            '💡 Development Insights:',
            '   This project showcases my expertise in combining',
            '   multiple technologies to create robust, efficient',
            '   solutions that meet real-world requirements.',
            '',
            '🔄 Navigation:',
            '   • Type "projects" to return to the project list',
            '   • Type another number (1-' + projects.length + ') to view a different project',
            '   • Type "help" to see all available commands'
          ], 25, 2500);
        } else {
          startTypewriterAnimation([
            '❌ Invalid Project Number',
            '═══════════════════════════════════════════════════════════',
            '',
            '🚫 Project Not Found:',
            `   Project #${trimmedCommand} does not exist in my portfolio.`,
            '',
            '📋 Available Projects:',
            `   Valid project numbers: 1 through ${projects.length}`,
            '',
            '💡 How to Fix:',
            '   • Type "projects" to see the complete project list',
            '   • Choose a valid project number (1-' + projects.length + ')',
            '   • Example: Type "1" for the first project',
            '',
            '🔄 Quick Navigation:',
            '   Type "projects" now to browse available projects! 🚀'
          ], 30, 2000);
        }
        break;

      case '':
        break;

      default:
        startTypewriterAnimation([
          `❌ Command not found: ${command}`,
          '💡 Type "help" to see available commands.'
        ], 25, 1500); // Very fast skip for error messages
        break;
    }

    // Add empty line only if not streaming
    if (!isStreaming) {
      addToHistory({ type: 'output', content: '' });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isStreaming) {
      setCommandHistory(prev => [...prev, input]);
      setHistoryIndex(-1);
      executeCommand(input);
      setInput('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const newIndex = historyIndex === -1 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1);
        setHistoryIndex(newIndex);
        setInput(commandHistory[newIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex !== -1) {
        const newIndex = historyIndex + 1;
        if (newIndex >= commandHistory.length) {
          setHistoryIndex(-1);
          setInput('');
        } else {
          setHistoryIndex(newIndex);
          setInput(commandHistory[newIndex]);
        }
      }
    }
  };

  return (
    <div className="h-screen flex flex-col bg-black text-green-400 font-mono relative text-sm">
      {/* Typewriter status and skip indicator */}
      {isStreaming && (
        <div className="absolute top-16 right-3 z-10">
          <div className={`bg-gray-800 px-3 py-1.5 rounded-md border shadow-lg transition-all duration-300 ${
            showSkipHint ? 'border-yellow-400 animate-pulse' : 'border-green-400'
          }`}>
            <div className="text-center">
              <div className={`text-xs font-bold ${showSkipHint ? 'text-yellow-400' : 'text-green-400'}`}>
                {showSkipHint ? '⚡ Skip Available' : '✍️ Typing...'}
              </div>
              <div className="text-xs text-gray-300">
                Line {currentLineIndex + 1} of {streamingQueue.length}
              </div>
              {showSkipHint && (
                <div className="text-xs text-yellow-300 mt-0.5 animate-bounce">
                  Press any key or click
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="bg-gray-800 px-3 py-1.5 flex items-center justify-between">
        <div className="flex items-center">
          <div className="flex space-x-1.5">
            <div className="w-2.5 h-2.5 bg-red-500 rounded-full"></div>
            <div className="w-2.5 h-2.5 bg-yellow-500 rounded-full"></div>
            <div className="w-2.5 h-2.5 bg-green-500 rounded-full"></div>
          </div>
          <div className="ml-3 text-gray-300 text-sm">Portfolio Terminal</div>
        </div>

        {isStreaming && (
          <div className="flex items-center space-x-4 text-green-400">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm">Typewriter mode...</span>
              {streamingQueue.length > 0 && (
                <span className="text-xs text-gray-400">
                  ({currentLineIndex + 1}/{streamingQueue.length})
                </span>
              )}
            </div>
            <div className="flex items-center space-x-3">
              {showSkipHint && (
                <span className="text-xs text-yellow-400 animate-pulse">
                  Press any key or click to skip
                </span>
              )}
              <button
                onClick={() => setIsMuted(!isMuted)}
                className="text-xs text-gray-400 hover:text-green-400 transition-colors"
              >
                {isMuted ? '🔇 Muted' : '🔊 Sound On'}
              </button>
            </div>
          </div>
        )}
      </div>
      
      <div
        ref={terminalRef}
        className="flex-1 p-3 overflow-y-auto cursor-pointer"
        onClick={() => {
          if (!isStreaming) {
            inputRef.current?.focus();
          }
        }}
      >
        {history.map((line, index) => (
          <div
            key={line.id || index}
            className={`mb-1 ${
              line.type === 'input' ? 'text-white' :
              line.type === 'error' ? 'text-red-400' :
              'text-green-400'
            }`}
          >
            <span>{line.content}</span>
            {line.isStreaming && (
              <span className="animate-pulse text-green-400 ml-1 font-bold">|</span>
            )}
          </div>
        ))}
        
        <form onSubmit={handleSubmit} className="flex items-center text-sm">
          <span className={`mr-2 ${isStreaming ? 'text-gray-500' : 'text-green-400'}`}>$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isStreaming}
            className={`flex-1 bg-transparent outline-none ${
              isStreaming ? 'text-gray-500 cursor-not-allowed' : 'text-white'
            }`}
            placeholder={isStreaming ? 'Typewriter in progress...' : ''}
            autoComplete="off"
            spellCheck="false"
          />
        </form>
      </div>
    </div>
  );
};

export default Terminal;
