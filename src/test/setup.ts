import '@testing-library/jest-dom';
import fetchMock from 'jest-fetch-mock';

// 启用 fetch mock
fetchMock.enableMocks();

// 模拟 window.matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => {},
  }),
});

// 模拟 ResizeObserver
global.ResizeObserver = class ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
};

// 提供 TextEncoder/TextDecoder
if (typeof global.TextEncoder === 'undefined') {
  const { TextEncoder, TextDecoder } = require('util');
  global.TextEncoder = TextEncoder;
  global.TextDecoder = TextDecoder;
}

// 提供 BroadcastChannel
if (typeof global.BroadcastChannel === 'undefined') {
  (global as any).BroadcastChannel = class BroadcastChannel {
    name: string;
    onmessage: ((event: any) => void) | null = null;
    constructor(name: string) { this.name = name; }
    postMessage(_data: any) {}
    close() {}
    addEventListener(_event: string, listener: any) { this.onmessage = listener; }
    removeEventListener() {}
  };
}

// 提供 ReadableStream
if (typeof global.ReadableStream === 'undefined') {
  Object.defineProperty(global, 'ReadableStream', {
    value: class ReadableStream {
      constructor() {}
      getReader() { return { read: () => Promise.resolve({ done: true, value: undefined }) }; }
      cancel() { return Promise.resolve(); }
    },
    writable: true,
  });
}

if (typeof global.WritableStream === 'undefined') {
  Object.defineProperty(global, 'WritableStream', {
    value: class WritableStream {
      constructor() {}
      getWriter() { return { write: () => Promise.resolve(), close: () => Promise.resolve() }; }
      abort() { return Promise.resolve(); }
    },
    writable: true,
  });
}

if (typeof global.TransformStream === 'undefined') {
  Object.defineProperty(global, 'TransformStream', {
    value: class TransformStream {
      readable: any;
      writable: any;
      constructor() {
        this.readable = { getReader: () => ({ read: () => Promise.resolve({ done: true }) }) };
        this.writable = { getWriter: () => ({ write: () => Promise.resolve(), close: () => Promise.resolve() }) };
      }
    },
    writable: true,
  });
}

// 清理每次测试后的状态
afterEach(() => {
  jest.clearAllMocks();
  fetchMock.resetMocks();
});
