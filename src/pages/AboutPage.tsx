import { useDevice } from '../hooks/useDeviceDetect';

const AboutPage = () => {
  const device = useDevice();

  return (
    <div className="space-y-6">
      <h1 className={`font-bold ${device === 'mobile' ? 'text-2xl' : 'text-3xl'}`}>
        关于我们
      </h1>

      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
        <div className="flex items-start space-x-4">
          <div className="text-4xl">🎯</div>
          <div>
            <h2 className="text-xl font-semibold">项目目标</h2>
            <p className="mt-2 text-gray-600 dark:text-gray-300">
              提供一套可直接落地应用的跨端 Web 项目模板，实现"一套代码，两端适配"。
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
        <div className="flex items-start space-x-4">
          <div className="text-4xl">🛠️</div>
          <div>
            <h2 className="text-xl font-semibold">技术栈</h2>
            <ul className="mt-2 space-y-1 text-gray-600 dark:text-gray-300">
              <li>• React 18 + TypeScript</li>
              <li>• Vite 5</li>
              <li>• Tailwind CSS 3</li>
              <li>• React Router DOM 6</li>
              <li>• Zustand</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
        <div className="flex items-start space-x-4">
          <div className="text-4xl">📋</div>
          <div>
            <h2 className="text-xl font-semibold">测试覆盖</h2>
            <ul className="mt-2 space-y-1 text-gray-600 dark:text-gray-300">
              <li>• Vitest - 单元测试</li>
              <li>• React Testing Library - 组件测试</li>
              <li>• MSW - API 模拟</li>
              <li>• Playwright - 端到端测试</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
