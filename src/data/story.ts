export interface StoryChoice {
  text: string;
  nextLevel?: number;
  action?: 'restart' | 'home';
}

export interface StoryLevel {
  level: number;
  text: string;
  choices?: StoryChoice[];
}

export const story: StoryLevel[] = [
  {
    level: 1,
    text: "Welcome to Mohamed's Digital Journey! You find yourself in a virtual representation of a developer's evolution through the world of computer science. The environment around you shifts between different eras of technology - from basic programming concepts to modern web applications. A holographic display shows: 'DEVELOPER JOURNEY INITIALIZING...' This is the story of a passionate developer from Morocco who transformed from learning basic algorithms to building complex SaaS solutions. How would you like to explore this journey?",
    choices: [
      {
        text: "Start from the beginning - explore the programming fundamentals",
        nextLevel: 1
      },
      {
        text: "Jump to the database design and analysis phase",
        nextLevel: 2
      },
      {
        text: "Discover the transition to modern web development",
        nextLevel: 3
      }
    ]
  },
  {
    level: 2,
    text: "You enter the Programming Fundamentals Chamber. Here, you witness the foundation of Mohamed's journey - learning the C programming language and understanding algorithms. The walls display flowing code snippets in C, showing loops, functions, and data structures. You can see how these fundamentals became the bedrock for everything that followed. The environment pulses with the logic and structure that would later enable complex software development.",
    choices: [
      {
        text: "Explore the algorithm implementations and logic building",
        nextLevel: 4
      },
      {
        text: "Move forward to the database design phase",
        nextLevel: 5
      },
      {
        text: "See how these fundamentals influenced later projects",
        nextLevel: 6
      }
    ]
  },
  {
    level: 3,
    text: "You arrive at the Database Design & Analysis Laboratory. Here, the Merise methodology comes to life through interactive 3D models of entity-relationship diagrams. You see SQL queries flowing like rivers of data, connecting MySQL databases with elegant precision. This phase represents Mohamed's deep dive into data organization and management - the crucial skills that would later support complex applications.",
    choices: [
      {
        text: "Examine the Merise methodology implementations",
        nextLevel: 7
      },
      {
        text: "Explore the SQL and MySQL mastery",
        nextLevel: 8
      },
      {
        text: "Continue to the web development transition",
        nextLevel: 9
      }
    ]
  },
  {
    level: 4,
    text: "You reach out and touch the terminal screen. It responds to your touch with a ripple effect, and suddenly you're pulled into the digital interface! You find yourself inside the terminal, surrounded by command lines and system processes. You can see the inner workings of the portfolio system - how commands are processed, how data flows, and how the interactive elements come to life.",
    choices: [
      {
        text: "Explore the command processing system",
        nextLevel: 10
      },
      {
        text: "Investigate the data flow patterns",
        nextLevel: 11
      },
      {
        text: "Try to find the exit back to the main interface",
        nextLevel: 12
      }
    ]
  },
  {
    level: 5,
    text: "The terminal responds instantly! A help menu materializes before you, listing all available commands: help, about, projects, skills, contact, game, clear. Each command glows with potential, waiting to reveal different aspects of the developer's portfolio. You realize this terminal is more than just a display - it's an interactive gateway to understanding the developer's capabilities.",
    choices: [
      {
        text: "Use the 'projects' command to see the developer's work",
        nextLevel: 5
      },
      {
        text: "Try the 'skills' command to explore technical abilities",
        nextLevel: 8
      },
      {
        text: "Use 'about' to learn the developer's story",
        nextLevel: 6
      }
    ]
  },
  {
    level: 6,
    text: "The screen fills with project cards, each one showcasing a different application or website. You see an e-commerce platform, a task management app, a weather dashboard, and more. Each project card displays the technologies used, live demo links, and detailed descriptions. The diversity and quality of the projects demonstrate the developer's versatility and expertise across different domains.",
    choices: [
      {
        text: "Examine the e-commerce platform in detail",
        nextLevel: 13
      },
      {
        text: "Look at the task management application",
        nextLevel: 14
      },
      {
        text: "Check out all projects and return to terminal",
        nextLevel: 15
      }
    ]
  },
  {
    level: 7,
    text: "A personal story unfolds on the screen. You learn about a passionate developer who loves creating interactive experiences and solving complex problems through code. The developer specializes in modern web technologies and has a particular interest in user experience and performance optimization. Their journey in tech started with curiosity and has evolved into expertise across multiple frameworks and languages.",
    choices: [
      {
        text: "Learn more about their technical journey",
        nextLevel: 8
      },
      {
        text: "Explore their project portfolio",
        nextLevel: 5
      },
      {
        text: "Find out how to get in touch",
        nextLevel: 9
      }
    ]
  },
  {
    level: 8,
    text: "You enter the Skills Laboratory, a space filled with floating technology icons and animated code examples. You see expertise in Frontend technologies like React, Next.js, and TypeScript; Backend skills including Node.js and Python; Database knowledge with MongoDB and PostgreSQL; and proficiency with modern development tools. Each skill is demonstrated through interactive examples and real project implementations.",
    choices: [
      {
        text: "Dive deeper into the frontend technologies",
        nextLevel: 16
      },
      {
        text: "Explore the backend and database skills",
        nextLevel: 17
      },
      {
        text: "See how these skills are applied in real projects",
        nextLevel: 5
      }
    ]
  },
  {
    level: 9,
    text: "The Contact Hub materializes as a communication center with multiple channels. You find email contact information, GitHub profile links, LinkedIn connections, and other professional networking options. The hub emphasizes the developer's openness to collaboration, new opportunities, and technical discussions. Everything is designed to make connecting as easy as possible.",
    choices: [
      {
        text: "Note the contact information and explore more of the portfolio",
        nextLevel: 15
      },
      {
        text: "Return to the main terminal to try other commands",
        nextLevel: 15
      },
      {
        text: "End your exploration here",
        nextLevel: 18
      }
    ]
  },
  {
    level: 10,
    text: "Inside the command processing system, you witness the elegant code architecture that powers this interactive portfolio. You see how user inputs are parsed, how different commands trigger specific responses, and how the terminal maintains state and history. The code is clean, well-documented, and follows modern React and TypeScript best practices.",
    choices: [
      {
        text: "Examine the React component structure",
        nextLevel: 16
      },
      {
        text: "Look at the TypeScript type definitions",
        nextLevel: 17
      },
      {
        text: "Return to the main interface",
        nextLevel: 15
      }
    ]
  },
  {
    level: 11,
    text: "You follow the data flow patterns and discover how information moves through the application. From user interactions to state management, from API calls to component updates - everything is orchestrated with precision. You see the use of modern React hooks, efficient state management, and optimized rendering patterns that make the portfolio both performant and interactive.",
    choices: [
      {
        text: "Study the state management patterns",
        nextLevel: 16
      },
      {
        text: "Explore the performance optimizations",
        nextLevel: 17
      },
      {
        text: "Exit back to the main terminal",
        nextLevel: 15
      }
    ]
  },
  {
    level: 12,
    text: "You find the exit portal - a swirling vortex of green code that leads back to the main terminal interface. As you step through, you carry with you a deeper understanding of the technical implementation behind this portfolio. The experience has shown you not just what the developer can build, but how they think about code architecture and user experience.",
    choices: [
      {
        text: "Return to the terminal with new insights",
        nextLevel: 15
      },
      {
        text: "Explore other aspects of the portfolio",
        nextLevel: 2
      }
    ]
  },
  {
    level: 13,
    text: "You dive deep into the e-commerce platform project. The implementation showcases full-stack development skills with user authentication, payment processing, inventory management, and a comprehensive admin dashboard. The use of React, Node.js, MongoDB, and Stripe integration demonstrates the developer's ability to build complex, real-world applications with multiple moving parts.",
    choices: [
      {
        text: "Examine other projects in the portfolio",
        nextLevel: 14
      },
      {
        text: "Return to explore different aspects",
        nextLevel: 15
      }
    ]
  },
  {
    level: 14,
    text: "The task management application reveals expertise in collaborative software development. Features like real-time updates, team collaboration, and project tracking show understanding of modern web application requirements. The use of Vue.js, Firebase, and PWA technologies demonstrates versatility beyond React and the ability to choose the right tools for specific project needs.",
    choices: [
      {
        text: "Look at more projects to see the full range",
        nextLevel: 6
      },
      {
        text: "Return to the main terminal interface",
        nextLevel: 15
      }
    ]
  },
  {
    level: 15,
    text: "You find yourself back at the main terminal interface, but now with a comprehensive understanding of the developer's capabilities. The interactive portfolio has successfully demonstrated technical skills, project experience, and creative problem-solving abilities. You realize this portfolio itself is a testament to the developer's skills - combining functionality with creativity to create an engaging user experience.",
    choices: [
      {
        text: "Restart the exploration journey",
        action: 'restart'
      },
      {
        text: "Exit to the actual portfolio terminal",
        action: 'home'
      }
    ]
  },
  {
    level: 16,
    text: "Your exploration of the frontend technologies reveals mastery of modern React patterns, including hooks, context, and component composition. The TypeScript integration shows attention to code quality and developer experience. The use of Tailwind CSS demonstrates understanding of utility-first styling and responsive design principles.",
    choices: [
      {
        text: "Continue exploring the technical stack",
        nextLevel: 17
      },
      {
        text: "See how these skills apply to real projects",
        nextLevel: 5
      },
      {
        text: "Complete your portfolio exploration",
        nextLevel: 15
      }
    ]
  },
  {
    level: 17,
    text: "The backend and database exploration reveals solid understanding of server-side development, API design, and data modeling. The developer's experience with Node.js, Python, and various databases shows versatility in building scalable backend systems. The integration of these technologies in full-stack projects demonstrates end-to-end development capabilities.",
    choices: [
      {
        text: "Review the complete technical skill set",
        nextLevel: 8
      },
      {
        text: "See these skills in action through projects",
        nextLevel: 5
      },
      {
        text: "Conclude your technical deep-dive",
        nextLevel: 15
      }
    ]
  },
  {
    level: 18,
    text: "Your journey through this interactive portfolio comes to an end. You've experienced a unique approach to showcasing technical skills - one that doesn't just tell you about the developer's capabilities, but lets you experience them firsthand. The combination of terminal interface, interactive storytelling, and comprehensive project showcase creates a memorable and engaging portfolio experience. Thank you for exploring!",
    choices: [
      {
        text: "Start the journey again",
        action: 'restart'
      },
      {
        text: "Return to the portfolio terminal",
        action: 'home'
      }
    ]
  }
];
