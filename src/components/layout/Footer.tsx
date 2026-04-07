import { useDevice } from '../../hooks/useDeviceDetect';

const Footer = () => {
  const device = useDevice();

  return (
    <footer className="bg-white dark:bg-gray-800 shadow-inner border-t dark:border-gray-700">
      <div className="container mx-auto px-4 py-6">
        {device === 'mobile' ? (
          // Mobile 端简化显示
          <div className="text-center text-gray-500 dark:text-gray-400 text-sm">
            <p>© 2024 跨端模板</p>
          </div>
        ) : (
          // PC 端多列信息
          <div className="grid grid-cols-3 gap-8 text-gray-600 dark:text-gray-300">
            <div>
              <h4 className="font-semibold mb-2">关于我们</h4>
              <p className="text-sm">提供优质的跨端解决方案</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">快速链接</h4>
              <div className="text-sm space-y-1">
                <p><a href="/" className="hover:text-primary-600">首页</a></p>
                <p><a href="/about" className="hover:text-primary-600">关于我们</a></p>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-2">联系方式</h4>
              <p className="text-sm">contact@example.com</p>
            </div>
          </div>
        )}
      </div>
    </footer>
  );
};

export default Footer;
