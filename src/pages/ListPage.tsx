import { useDevice } from '../hooks/useDeviceDetect';

interface ListItem {
  id: number;
  title: string;
  description: string;
  category: string;
}

const mockList: ListItem[] = [
  { id: 1, title: '列表项 1', description: '这是第一条列表项的描述内容', category: '技术' },
  { id: 2, title: '列表项 2', description: '这是第二条列表项的描述内容', category: '产品' },
  { id: 3, title: '列表项 3', description: '这是第三条列表项的描述内容', category: '设计' },
  { id: 4, title: '列表项 4', description: '这是第四条列表项的描述内容', category: '技术' },
  { id: 5, title: '列表项 5', description: '这是第五条列表项的描述内容', category: '运营' },
];

const ListPage = () => {
  const device = useDevice();

  return (
    <div className="space-y-4">
      <h1 className={`font-bold ${device === 'mobile' ? 'text-2xl' : 'text-3xl'}`}>
        列表页
      </h1>
      <p className="text-gray-600 dark:text-gray-400">
        当前设备: <span className="capitalize font-medium">{device}</span>
      </p>

      {/* 列表内容 */}
      <div className={`grid gap-4 ${device === 'mobile' ? 'grid-cols-1' : 'grid-cols-2 lg:grid-cols-3'}`}>
        {mockList.map((item) => (
          <div
            key={item.id}
            className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
          >
            <span className="inline-block px-2 py-1 text-xs rounded-full bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 mb-2">
              {item.category}
            </span>
            <h3 className="font-semibold text-lg">{item.title}</h3>
            <p className="mt-2 text-gray-600 dark:text-gray-400 text-sm">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ListPage;
