// Central config — reads from .env
export const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
export const MEDIA_BASE = API_BASE.replace('/api', '');

/** Build full URL for uploaded media */
export const mediaUrl = (path) => path ? `${MEDIA_BASE}${path}` : null;
