import { useDevice } from '../hooks/useDeviceDetect';
import Button from '../components/ui/Button';

const HomePage = () => {
  const device = useDevice();

  return (
    <div className="space-y-6">
      {/* 欢迎横幅 */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-400 rounded-2xl p-6 text-white">
        <h1 className={`font-bold ${device === 'mobile' ? 'text-2xl' : 'text-4xl'}`}>
          欢迎使用跨端模板
        </h1>
        <p className="mt-2 opacity-90">
          基于 React + Tailwind CSS + Vite 构建，一套代码适配所有设备
        </p>
      </div>

      {/* 功能卡片 */}
      <div className={`grid gap-4 ${device === 'mobile' ? 'grid-cols-1' : 'grid-cols-3'}`}>
        {[
          { title: '响应式布局', desc: '自动适配手机、平板、电脑', icon: '📱' },
          { title: '设备感知', desc: '智能识别设备类型，差异化渲染', icon: '🧠' },
          { title: '开箱即用', desc: '配置完整，快速启动项目', icon: '🚀' },
        ].map((feature) => (
          <div
            key={feature.title}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm"
          >
            <span className="text-4xl">{feature.icon}</span>
            <h3 className="mt-4 font-semibold text-lg">{feature.title}</h3>
            <p className="mt-2 text-gray-600 dark:text-gray-300">{feature.desc}</p>
          </div>
        ))}
      </div>

      {/* 操作区域 */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6">
        <h2 className="text-xl font-semibold mb-4">当前设备信息</h2>
        <div className="flex items-center space-x-4">
          <span className="text-2xl">
            {device === 'mobile' ? '📱' : device === 'tablet' ? '📲' : '💻'}
          </span>
          <div>
            <p className="font-medium capitalize">{device}</p>
            <p className="text-sm text-gray-500">
              {device === 'mobile' && '移动端布局已启用'}
              {device === 'tablet' && '平板布局已启用'}
              {device === 'pc' && '桌面布局已启用'}
            </p>
          </div>
        </div>
      </div>

      {/* 示例按钮 */}
      <div className="flex flex-wrap gap-4">
        <Button variant="primary">主要按钮</Button>
        <Button variant="secondary">次要按钮</Button>
        <Button variant="outline">描边按钮</Button>
        <Button variant="ghost">幽灵按钮</Button>
      </div>
    </div>
  );
};

export default HomePage;
