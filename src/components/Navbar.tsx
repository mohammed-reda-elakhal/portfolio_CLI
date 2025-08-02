import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Navbar = () => {
  const pathname = usePathname();

  const navItems = [
    { href: '/', label: 'Terminal', icon: '>' },
    { href: '/game', label: 'Game', icon: '🎮' },
  ];

  return (
    <nav className="bg-gray-800 border-b border-gray-700">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="text-green-400 font-bold text-xl font-mono">
            Portfolio.exe
          </Link>

          {/* Navigation Links */}
          <div className="flex space-x-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  pathname === item.href
                    ? 'bg-green-400 text-black'
                    : 'text-gray-300 hover:text-white hover:bg-gray-700'
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="flex items-center space-x-4">
            <a
              href="mailto:your.email@example.com"
              className="text-gray-400 hover:text-green-400 transition-colors"
              title="Contact"
            >
              📧
            </a>
            <a
              href="https://github.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-green-400 transition-colors"
              title="GitHub"
            >
              🔗
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
