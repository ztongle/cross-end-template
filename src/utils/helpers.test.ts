import { describe, it, expect, beforeEach, afterEach, jest } from '@jest/globals';
import {
  formatDate,
  formatNumber,
  debounce,
  throttle,
  isMobileDevice,
  getPagination,
} from './helpers';

describe('helpers 工具函数', () => {
  describe('formatDate', () => {
    it('应该正确格式化日期为短格式', () => {
      const date = new Date('2024-03-15');
      expect(formatDate(date, 'short')).toBe('2024/03/15');
    });

    it('应该正确格式化日期字符串', () => {
      const dateStr = '2024-03-15T10:30:00';
      expect(formatDate(dateStr, 'short')).toBe('2024/03/15');
    });

    it('应该正确格式化日期为长格式', () => {
      const date = new Date('2024-03-15');
      const result = formatDate(date, 'long');
      expect(result).toContain('2024');
      expect(result).toContain('3月');
      expect(result).toContain('15日');
    });
  });

  describe('formatNumber', () => {
    it('应该正确格式化整数', () => {
      expect(formatNumber(1234567)).toBe('1,234,567');
    });

    it('应该正确格式化浮点数', () => {
      expect(formatNumber(1234.56, 2)).toBe('1,234.56');
    });

    it('应该正确格式化带小数的数字', () => {
      expect(formatNumber(1000, 2)).toBe('1,000.00');
    });
  });

  describe('debounce', () => {
    beforeEach(() => {
      jest.useFakeTimers();
    });

    afterEach(() => {
      jest.useRealTimers();
    });

    it('应该延迟执行函数', () => {
      const func = jest.fn();
      const debouncedFunc = debounce(func, 100);
      
      debouncedFunc();
      expect(func).not.toHaveBeenCalled();
      
      jest.advanceTimersByTime(100);
      expect(func).toHaveBeenCalledTimes(1);
    });

    it('应该只执行最后一次调用', () => {
      const func = jest.fn();
      const debouncedFunc = debounce(func, 100);
      
      debouncedFunc();
      jest.advanceTimersByTime(50);
      debouncedFunc();
      jest.advanceTimersByTime(50);
      debouncedFunc();
      jest.advanceTimersByTime(100);
      
      expect(func).toHaveBeenCalledTimes(1);
    });
  });

  describe('throttle', () => {
    beforeEach(() => {
      jest.useFakeTimers();
    });

    afterEach(() => {
      jest.useRealTimers();
    });

    it('应该限制函数执行频率', () => {
      const func = jest.fn();
      const throttledFunc = throttle(func, 100);
      
      throttledFunc();
      expect(func).toHaveBeenCalledTimes(1);
      
      throttledFunc();
      expect(func).toHaveBeenCalledTimes(1); // 节流中，不执行
      
      jest.advanceTimersByTime(100);
      throttledFunc();
      expect(func).toHaveBeenCalledTimes(2);
    });
  });

  describe('isMobileDevice', () => {
    it('应该在移动设备 UA 下返回 true', () => {
      Object.defineProperty(navigator, 'userAgent', {
        value: 'Mozilla/5.0 (iPhone; CPU iPhone OS 14_0 like Mac OS X)',
        configurable: true,
      });
      expect(isMobileDevice()).toBe(true);
    });

    it('应该在桌面 UA 下返回 false', () => {
      Object.defineProperty(navigator, 'userAgent', {
        value: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        configurable: true,
      });
      expect(isMobileDevice()).toBe(false);
    });
  });

  describe('getPagination', () => {
    it('应该正确生成分页信息', () => {
      const result = getPagination(100, 2, 10);
      
      expect(result).toEqual({
        total: 100,
        currentPage: 2,
        pageSize: 10,
        totalPages: 10,
        hasPrev: true,
        hasNext: true,
      });
    });

    it('应该在第一页时 hasPrev 为 false', () => {
      const result = getPagination(100, 1, 10);
      expect(result.hasPrev).toBe(false);
      expect(result.hasNext).toBe(true);
    });

    it('应该在最后一页时 hasNext 为 false', () => {
      const result = getPagination(100, 10, 10);
      expect(result.hasPrev).toBe(true);
      expect(result.hasNext).toBe(false);
    });

    it('应该处理总数不足一页的情况', () => {
      const result = getPagination(5, 1, 10);
      expect(result.totalPages).toBe(1);
      expect(result.hasPrev).toBe(false);
      expect(result.hasNext).toBe(false);
    });
  });
});
