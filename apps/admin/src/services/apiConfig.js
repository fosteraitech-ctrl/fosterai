const serverBaseUrl = import.meta.env.VITE_API_SERVER_URL || 'http://localhost:8081';

const config = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || `${serverBaseUrl}/api`,
  serverBaseUrl,
  staffApiBaseUrl: import.meta.env.VITE_API_BASE_URL || `${serverBaseUrl}/api`,
  staffServerBaseUrl: serverBaseUrl
};

export default config;
