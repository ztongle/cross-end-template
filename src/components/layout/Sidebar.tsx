import { useDevice } from '../../hooks/useDeviceDetect';

const Sidebar = () => {
  const device = useDevice();

  const menuItems = [
    { label: '仪表盘', path: '/', icon: '📊' },
    { label: '用户管理', path: '/users', icon: '👥' },
    { label: '内容管理', path: '/content', icon: '📝' },
    { label: '系统设置', path: '/settings', icon: '⚙️' },
  ];

  return (
    <aside
      className={`
        ${device === 'mobile' ? 'hidden' : 'block'}
        w-64 bg-white dark:bg-gray-800 shadow-lg md:shadow-none
        min-h-screen md:min-h-0
        border-r dark:border-gray-700
      `}
    >
      <nav className="p-4 space-y-2">
        {menuItems.map((item) => (
          <a
            key={item.path}
            href={item.path}
            className="flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-700 dark:text-gray-200 hover:bg-primary-50 dark:hover:bg-gray-700 transition-colors"
          >
            <span className="text-xl">{item.icon}</span>
            <span>{item.label}</span>
          </a>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
