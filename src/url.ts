// Builds an internal link that works both on the demo URL (with a base path)
// and on the final domain (no base path). Usage: url('about/')
export const url = (path = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path}`;
