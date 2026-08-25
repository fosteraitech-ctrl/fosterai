import { useEffect, useState } from 'react';
import apiConfig from './apiConfig';
import { getIcon } from './iconRegistry';
import { getImageUrl } from './imageConfig';
import { products as defaultProducts, type ProductItem } from '../data/products';

const mapProduct = (item: any): ProductItem => ({
  slug: item.link || item._id,
  title: item.title,
  tagline: item.subtitle || '',
  industry: item.category || 'Enterprise',
  icon: getIcon(item?.meta?.iconKey),
  image: item.image ? getImageUrl(item.image) : undefined,
  shortDesc: item.description || '',
  longDesc: item?.meta?.longDesc || item.description || '',
  features: Array.isArray(item?.meta?.features) ? item.meta.features : [],
  idealFor: item?.meta?.idealFor || '',
});

export function useProductsData() {
  const [products, setProducts] = useState<ProductItem[]>(defaultProducts);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(`${apiConfig.apiBaseUrl}/cms/products`);
        if (!cancelled && res.ok) {
          const data = await res.json();
          const items = (data.items || []).map(mapProduct);
          if (items.length) setProducts(items);
        }
      } catch (error) {
        console.error('Failed to load products from CMS:', error);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return { products, loading };
}

export default useProductsData;
