import { Outlet } from 'react-router-dom';
import { useDevice } from '../hooks/useDeviceDetect';
import { DeviceContext } from '../hooks/useDeviceDetect';
import Header from '../components/layout/Header';
import Sidebar from '../components/layout/Sidebar';
import Footer from '../components/layout/Footer';

const MainLayout = () => {
  const device = useDevice();

  return (
    <DeviceContext.Provider value={device}>
      <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
        {/* 头部 */}
        <Header />

        {/* 主体 */}
        <div className="flex-1 flex flex-col md:flex-row">
          {/* PC 显示侧边栏，Mobile 默认隐藏 */}
          {device !== 'mobile' && <Sidebar />}

          <main
            className={`flex-1 p-4 ${
              device === 'mobile' ? 'w-full' : 'md:ml-64'
            }`}
          >
            <Outlet />
          </main>
        </div>

        {/* 底部 */}
        <Footer />
      </div>
    </DeviceContext.Provider>
  );
};

export default MainLayout;
