import { createContext, useContext, useEffect, useState } from 'react';
import { ASSETS, DEFAULT_CONTENT } from '../data/siteContent';

export const API_BASE = '';
export const uploadCache = new Map();

const TOKEN_KEY = 'ggp_admin_token';
const CONTENT_CACHE_KEY = 'ggp_content_v1';

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
}

export async function apiFetch(path, { method = 'GET', body, raw, contentType } = {}) {
  const headers = {};
  const token = getToken();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  if (raw) {
    headers['Content-Type'] = contentType;
  } else if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }

  let res;
  try {
    res = await fetch(`${API_BASE}/api${path}`, {
      method,
      headers,
      body: raw ?? (body === undefined ? undefined : JSON.stringify(body)),
    });
  } catch {
    throw new Error('Cannot reach the clinic server. Check your connection.');
  }

  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && path !== '/login') {
    setToken(null);
    window.dispatchEvent(new Event('admin-logout'));
  }
  if (!res.ok) {
    const err = new Error(data.error || `Request failed (${res.status}).`);
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}

const ContentContext = createContext(DEFAULT_CONTENT);

export function resolveAsset(value) {
  if (!value) return '';
  if (value.startsWith('asset:')) {
    return ASSETS[value.slice(6)] || '';
  }
  if (value.startsWith('/uploads/')) {
    return uploadCache.get(value) || API_BASE + value;
  }
  return value;
}

const isPlainObject = (v) => v && typeof v === 'object' && !Array.isArray(v);

function deepMerge(base, override) {
  if (override === undefined) return base;
  if (!isPlainObject(base) || !isPlainObject(override)) return override;
  const result = { ...base };
  for (const key of Object.keys(override)) {
    result[key] = deepMerge(base[key], override[key]);
  }
  return result;
}

export function mergeContent(overrides = {}) {
  const merged = {};
  for (const key of Object.keys(DEFAULT_CONTENT)) {
    merged[key] = deepMerge(DEFAULT_CONTENT[key], overrides[key]);
  }
  return merged;
}

function readCachedContent() {
  try {
    const raw = localStorage.getItem(CONTENT_CACHE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function ContentProvider({ children }) {
  const cached = readCachedContent();
  const [content, setContent] = useState(() => mergeContent(cached || {}));
  const [ready, setReady] = useState(!!cached);

  useEffect(() => {
    const timer = setTimeout(() => setReady(true), 2500);
    fetch(`${API_BASE}/api/content`)
      .then((res) => (res.ok ? res.json() : Promise.reject(res)))
      .then(({ sections }) => {
        localStorage.setItem(CONTENT_CACHE_KEY, JSON.stringify(sections));
        setContent(mergeContent(sections));
      })
      .catch(() => {})
      .finally(() => {
        clearTimeout(timer);
        setReady(true);
      });
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (content.pages.meta?.title) {
      document.title = content.pages.meta.title;
    }
  }, [content]);

  return ready ? (
    <ContentContext.Provider value={content}>{children}</ContentContext.Provider>
  ) : (
    <div className="min-h-screen bg-pine-950" />
  );
}

export function useContent() {
  return useContext(ContentContext);
}
