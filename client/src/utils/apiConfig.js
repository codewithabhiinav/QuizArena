import axios from 'axios';

const configuredApiUrl = import.meta.env.VITE_API_URL?.trim();

if (import.meta.env.PROD && !configuredApiUrl) {
  throw new Error(
    'VITE_API_URL is missing. Set it in Vercel to your Render backend URL.'
  );
}

export const API_BASE_URL = (
  configuredApiUrl || 'http://localhost:5000'
).replace(/\/+$/, '');

axios.defaults.baseURL = API_BASE_URL;
axios.defaults.withCredentials = true;

export default axios;
