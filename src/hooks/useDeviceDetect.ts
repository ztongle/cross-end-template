import { useState, useEffect, createContext, useContext } from 'react';

export type DeviceType = 'mobile' | 'tablet' | 'pc';

/**
 * 检测设备类型（基于窗口宽度）
 * 断点：Mobile <768px，Tablet 768-1024px，PC >1024px
 */
export const useDeviceDetect = (): DeviceType => {
  const [device, setDevice] = useState<DeviceType>('pc');

  useEffect(() => {
    const checkDevice = () => {
      const width = window.innerWidth;
      if (width < 768) return 'mobile';
      if (width >= 768 && width < 1024) return 'tablet';
      return 'pc';
    };

    // 初始检测 + 窗口 resize 监听
    setDevice(checkDevice());
    const handleResize = () => setDevice(checkDevice());
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return device;
};

// 设备类型 Context（全局共享设备状态）
export const DeviceContext = createContext<DeviceType>('pc');

export const useDevice = () => useContext(DeviceContext);
