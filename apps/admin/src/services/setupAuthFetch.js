import config from './apiConfig';
import { getToken, clearSession } from './authToken';

// The admin app makes many scattered raw fetch() calls instead of going
// through a shared client. Patching window.fetch once here is the only way
// to attach the auth token to all of them without touching every call site.
const originalFetch = window.fetch.bind(window);

window.fetch = async (input, init = {}) => {
  const url = typeof input === 'string' ? input : input?.url || '';
  const isApiRequest = url.startsWith(config.apiBaseUrl);
  const token = getToken();

  let finalInit = init;
  if (isApiRequest && token) {
    const headers = new Headers(init.headers || (typeof input !== 'string' ? input.headers : undefined));
    if (!headers.has('Authorization')) {
      headers.set('Authorization', `Bearer ${token}`);
    }
    finalInit = { ...init, headers };
  }

  const response = await originalFetch(input, finalInit);

  if (isApiRequest && response.status === 401 && !url.includes('/admin/login')) {
    clearSession();
    if (window.location.pathname !== '/login') {
      window.location.href = '/login';
    }
  }

  return response;
};
