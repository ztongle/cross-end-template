import { describe, it, expect, beforeEach, afterEach, jest } from '@jest/globals';
import { renderHook } from '@testing-library/react';
import { useDeviceDetect } from './useDeviceDetect';

// 模拟 resize 事件
const mockMatchMedia = (width: number) => {
  Object.defineProperty(window, 'innerWidth', {
    writable: true,
    configurable: true,
    value: width,
  });
};

describe('useDeviceDetect', () => {
  beforeEach(() => {
    jest.spyOn(window, 'addEventListener');
    jest.spyOn(window, 'removeEventListener');
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('应该返回 mobile 当窗口宽度 < 768px', () => {
    mockMatchMedia(375);
    const { result } = renderHook(() => useDeviceDetect());
    expect(result.current).toBe('mobile');
  });

  it('应该返回 tablet 当窗口宽度在 768px - 1024px 之间', () => {
    mockMatchMedia(768);
    const { result } = renderHook(() => useDeviceDetect());
    expect(result.current).toBe('tablet');
  });

  it('应该返回 pc 当窗口宽度 >= 1024px', () => {
    mockMatchMedia(1024);
    const { result } = renderHook(() => useDeviceDetect());
    expect(result.current).toBe('pc');
  });

  it('应该监听 resize 事件', () => {
    mockMatchMedia(1024);
    renderHook(() => useDeviceDetect());
    expect(window.addEventListener).toHaveBeenCalledWith('resize', expect.any(Function));
  });

  it('应该在 unmount 时移除 resize 监听', () => {
    mockMatchMedia(1024);
    const { unmount } = renderHook(() => useDeviceDetect());
    unmount();
    expect(window.removeEventListener).toHaveBeenCalledWith('resize', expect.any(Function));
  });
});
