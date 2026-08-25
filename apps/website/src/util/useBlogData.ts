import { useEffect, useState } from 'react';
import apiConfig from './apiConfig';
import { getImageUrl } from './imageConfig';

export interface BlogPost {
  slug: string;
  title: string;
  author: string;
  category: string;
  excerpt: string;
  content: string;
  image?: string;
  publishedAt: string;
}

const mapPost = (item: any): BlogPost => ({
  slug: item.link || item._id,
  title: item.title,
  author: item.subtitle || 'FosterAI Team',
  category: item.category || 'General',
  excerpt: item.description || '',
  content: item?.meta?.content || item.description || '',
  image: item.image ? getImageUrl(item.image) : undefined,
  publishedAt: item.createdAt || '',
});

export function useBlogData() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(`${apiConfig.apiBaseUrl}/cms/blog`);
        if (!cancelled && res.ok) {
          const data = await res.json();
          setPosts((data.items || []).map(mapPost));
        }
      } catch (error) {
        console.error('Failed to load blog posts:', error);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return { posts, loading };
}

export default useBlogData;
