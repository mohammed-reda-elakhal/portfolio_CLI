interface Command {
  name: string;
  description: string;
  usage?: string;
}

const commands: Command[] = [
  {
    name: 'help',
    description: 'Show available commands',
    usage: 'help'
  },
  {
    name: 'about',
    description: 'Learn about my journey',
    usage: 'about'
  },
  {
    name: 'projects',
    description: 'View my projects portfolio',
    usage: 'projects'
  },
  {
    name: 'skills',
    description: 'See my technical skills',
    usage: 'skills'
  },
  {
    name: 'contact',
    description: 'Get my contact information',
    usage: 'contact'
  },
  {
    name: 'cv',
    description: 'View/download my CV',
    usage: 'cv'
  },
  {
    name: 'game',
    description: 'Start the interactive story game',
    usage: 'game'
  },
  {
    name: 'clear',
    description: 'Clear the terminal',
    usage: 'clear'
  }
];

interface CommandListProps {
  onCommandClick?: (command: string) => void;
}

const CommandList = ({ onCommandClick }: CommandListProps) => {
  return (
    <div className="bg-gray-800 rounded-lg p-6">
      <h2 className="text-xl font-bold text-green-400 mb-4">Available Commands</h2>
      <div className="space-y-3">
        {commands.map((command) => (
          <div 
            key={command.name}
            className="border-l-2 border-green-400 pl-4 hover:bg-gray-700 p-2 rounded cursor-pointer transition-colors"
            onClick={() => onCommandClick?.(command.name)}
          >
            <div className="flex items-center space-x-2">
              <span className="text-green-400 font-mono font-bold">{command.name}</span>
              <span className="text-gray-400">-</span>
              <span className="text-gray-300">{command.description}</span>
            </div>
            {command.usage && (
              <div className="text-sm text-gray-500 font-mono mt-1">
                Usage: {command.usage}
              </div>
            )}
          </div>
        ))}
      </div>
      
      <div className="mt-6 p-4 bg-gray-900 rounded border border-gray-600">
        <h3 className="text-green-400 font-semibold mb-2">Tips:</h3>
        <ul className="text-sm text-gray-300 space-y-1">
          <li>• Use ↑/↓ arrow keys to navigate command history</li>
          <li>• Click anywhere in the terminal to focus input</li>
          <li>• Type commands exactly as shown</li>
          <li>• Try the "game" command for an interactive experience!</li>
        </ul>
      </div>
    </div>
  );
};

export default CommandList;
