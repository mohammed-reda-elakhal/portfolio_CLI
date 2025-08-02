# Mohamed's Interactive Portfolio Terminal

A unique portfolio website designed as a terminal interface with interactive commands and a story-based game mode. This portfolio showcases the journey of a full-stack developer from Morocco, featuring expertise in C#, React.js, Node.js, and SaaS solutions. Built with Next.js 13+ and TypeScript.

## Features

- **Terminal Interface**: Interactive command-line portfolio experience
- **Story Game Mode**: Engaging narrative that showcases skills and projects
- **Project Showcase**: Dynamic project cards with detailed information
- **Responsive Design**: Works seamlessly on desktop and mobile
- **Modern Tech Stack**: Next.js 13+, TypeScript, Tailwind CSS

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Landing page with Terminal
│   ├── game/page.tsx         # Story game mode
│   ├── project/[id]/page.tsx # Dynamic project details
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles
├── components/
│   ├── Terminal.tsx          # Main terminal component
│   ├── CommandList.tsx       # Available commands display
│   ├── ProjectCard.tsx       # Project showcase cards
│   ├── GameLevel.tsx         # Story game levels
│   └── Navbar.tsx           # Optional navigation
├── data/
│   ├── projects.ts          # Project information
│   └── story.ts             # Story game content
└── styles/
    └── terminal.css         # Terminal-specific styles

public/
├── images/                  # Project screenshots
├── pixel-character.svg      # Character for story mode
└── favicon.ico
```

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## Customization

### 1. Update Project Information

Edit `src/data/projects.ts` to add your own projects:

```typescript
export const projects: Project[] = [
  {
    id: 'your-project',
    name: 'Your Project Name',
    description: 'Project description...',
    tech: ['React', 'TypeScript', 'Next.js'],
    link: 'https://your-project.com',
    image: '/images/your-project.png'
  }
];
```

### 2. Customize Story Content

Modify `src/data/story.ts` to create your own interactive story:

```typescript
export const story: StoryLevel[] = [
  {
    level: 1,
    text: "Your story text here...",
    choices: [
      {
        text: "Choice 1",
        nextLevel: 2
      }
    ]
  }
];
```

### 3. Add Project Images

Place your project screenshots in the `public/images/` directory and reference them in your projects data.

### 4. Update Contact Information

Edit the contact information in `src/components/Terminal.tsx` in the contact command case.

### 5. Customize Terminal Commands

Add new commands or modify existing ones in the `executeCommand` function in `src/components/Terminal.tsx`.

## Available Terminal Commands

- `help` - Show available commands
- `about` - Learn about Mohamed's development journey
- `projects` - View project portfolio (Downtime Monitor, Delivery App, SaaS Solutions)
- `skills` - See technical skills (C#, React.js, Node.js, Database Design)
- `contact` - Get contact information
- `cv` - View/download CV
- `game` - Start interactive story mode
- `clear` - Clear terminal history

## Technologies Used

- **Next.js 13+** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS v4** - Utility-first CSS framework
- **React Hooks** - Modern React patterns
- **SVG Graphics** - Scalable vector graphics for character

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Deploy automatically

### Other Platforms

Build the project:
```bash
npm run build
```

The built files will be in the `.next` directory.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

If you find this portfolio template helpful, please consider:
- ⭐ Starring the repository
- 🐛 Reporting bugs
- 💡 Suggesting new features
- 🤝 Contributing to the code

---

**Note**: Remember to replace placeholder content with your actual information before deploying!
