const normalizeBaseUrl = (url) => url.replace(/\/$/, "");

export const API_BASE_URL = normalizeBaseUrl(
    import.meta.env.VITE_API_URL || "/api"
);

export const apiUrl = (path) => `${API_BASE_URL}${path.startsWith("/") ? path : `/${path}`}`;
