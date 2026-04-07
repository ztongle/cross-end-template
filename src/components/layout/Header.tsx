import { useState } from 'react';
import { useDevice } from '../../hooks/useDeviceDetect';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onDrawerToggle?: (open: boolean) => void;
}

const Header = ({ onDrawerToggle }: HeaderProps) => {
  const device = useDevice();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleDrawerToggle = () => {
    const newState = !drawerOpen;
    setDrawerOpen(newState);
    onDrawerToggle?.(newState);
  };

  // 导航链接
  const navLinks = [
    { label: '首页', path: '/' },
    { label: '列表', path: '/list' },
    { label: '关于', path: '/about' },
  ];

  return (
    <header className="bg-white dark:bg-gray-800 shadow-sm">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <span className="text-xl font-bold text-primary-600">跨端模板</span>
        </div>

        {/* PC 端导航 */}
        <nav className="hidden md:flex space-x-6">
          {navLinks.map((link) => (
            <a
              key={link.path}
              href={link.path}
              className="text-gray-700 dark:text-gray-200 hover:text-primary-600 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Mobile 端汉堡菜单按钮 */}
        <button
          onClick={handleDrawerToggle}
          className="md:hidden p-2 text-gray-700 dark:text-gray-200"
          aria-label="菜单"
        >
          {drawerOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile 端抽屉菜单 */}
      {drawerOpen && device === 'mobile' && (
        <nav className="md:hidden bg-white dark:bg-gray-800 border-t dark:border-gray-700">
          {navLinks.map((link) => (
            <a
              key={link.path}
              href={link.path}
              className="block px-4 py-3 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Header;
