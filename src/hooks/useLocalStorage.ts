import { useState, useEffect } from 'react';

/** SSR-safe localStorage hook */
export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T | ((prev: T) => T)) => void] {
  // 初始化状态
  const [storedValue, setStoredValue] = useState<T>(initialValue);
  const [isHydrated, setIsHydrated] = useState(false);

  // 从 localStorage 读取初始值（只在客户端执行）
  useEffect(() => {
    setIsHydrated(true);
    
    if (typeof window === 'undefined') {
      return;
    }

    try {
      const item = window.localStorage.getItem(key);
      if (item) {
        setStoredValue(JSON.parse(item));
      }
    } catch (error) {
      console.warn(`Error reading localStorage key "${key}":`, error);
    }
  }, [key]);

  // 保存到 localStorage
  const setValue = (value: T | ((prev: T) => T)) => {
    try {
      // 允许值是函数（类似 useState 的更新函数）
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);

      if (typeof window !== 'undefined') {
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      }
    } catch (error) {
      console.warn(`Error setting localStorage key "${key}":`, error);
    }
  };

  // 在 hydration 完成前返回初始值，避免 SSR/客户端不匹配
  return [isHydrated ? storedValue : initialValue, setValue];
}
