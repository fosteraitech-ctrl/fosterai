import { useEffect, useState } from 'react';
import apiConfig from './apiConfig';

export function useSiteContent<T extends Record<string, string>>(key: string, defaults: T): T {
  const [content, setContent] = useState<T>(defaults);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const res = await fetch(`${apiConfig.apiBaseUrl}/site-content/${key}`);
        if (!res.ok) return;
        const { data } = await res.json();
        if (cancelled || !data) return;
        const merged = { ...defaults };
        (Object.keys(defaults) as Array<keyof T>).forEach((field) => {
          if (data[field]) merged[field] = data[field];
        });
        setContent(merged);
      } catch (error) {
        console.error(`Failed to load site content for "${key}":`, error);
      }
    };
    load();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return content;
}

export default useSiteContent;
