const TOKEN_KEY = 'admin_token';
const ADMIN_KEY = 'admin_profile';

export const getToken = () => localStorage.getItem(TOKEN_KEY);

export const setSession = (token, admin) => {
  localStorage.setItem(TOKEN_KEY, token);
  if (admin) localStorage.setItem(ADMIN_KEY, JSON.stringify(admin));
};

export const getAdminProfile = () => {
  try {
    const raw = localStorage.getItem(ADMIN_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const clearSession = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(ADMIN_KEY);
};

export const isAuthenticated = () => Boolean(getToken());
