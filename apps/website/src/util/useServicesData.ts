import { useEffect, useState } from 'react';
import apiConfig from './apiConfig';
import { getIcon } from './iconRegistry';
import { getImageUrl } from './imageConfig';
import {
  services as defaultServices,
  digitalServices as defaultDigitalServices,
  type ServiceItem,
  type DigitalServiceItem,
} from '../data/services';

const mapService = (item: any): ServiceItem => ({
  slug: item.link || item._id,
  title: item.title,
  category: item.category || 'Services',
  icon: getIcon(item?.meta?.iconKey),
  image: item.image ? getImageUrl(item.image) : undefined,
  shortDesc: item.description || '',
  longDesc: item?.meta?.longDesc || item.description || '',
  features: Array.isArray(item?.meta?.features) ? item.meta.features : [],
});

const mapDigitalService = (item: any): DigitalServiceItem => ({
  slug: item.link || item._id,
  title: item.title,
  icon: getIcon(item?.meta?.iconKey),
  shortDesc: item.description || '',
});

export function useServicesData() {
  const [services, setServices] = useState<ServiceItem[]>(defaultServices);
  const [digitalServices, setDigitalServices] = useState<DigitalServiceItem[]>(defaultDigitalServices);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [servicesRes, digitalRes] = await Promise.allSettled([
          fetch(`${apiConfig.apiBaseUrl}/cms/services`),
          fetch(`${apiConfig.apiBaseUrl}/cms/digital-services`),
        ]);
        if (!cancelled && servicesRes.status === 'fulfilled' && servicesRes.value.ok) {
          const data = await servicesRes.value.json();
          const items = (data.items || []).map(mapService);
          if (items.length) setServices(items);
        }
        if (!cancelled && digitalRes.status === 'fulfilled' && digitalRes.value.ok) {
          const data = await digitalRes.value.json();
          const items = (data.items || []).map(mapDigitalService);
          if (items.length) setDigitalServices(items);
        }
      } catch (error) {
        console.error('Failed to load services from CMS:', error);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const serviceCategories = Array.from(new Set(services.map((s) => s.category)));

  return { services, serviceCategories, digitalServices, loading };
}

export default useServicesData;
