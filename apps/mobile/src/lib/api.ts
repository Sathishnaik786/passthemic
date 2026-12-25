import * as SecureStore from 'expo-secure-store';
import { MOCK_ARTICLES, filterMockArticles } from '@passthemic/mock-data';

const API_BASE =
  (globalThis as { process?: { env?: Record<string, string> } }).process?.env?.EXPO_PUBLIC_API_URL ??
  'http://localhost:4000/api/v1';
const TOKEN_KEY = 'ptm_access_token';

export async function getStoredToken(): Promise<string | null> {
  try {
    return await SecureStore.getItemAsync(TOKEN_KEY);
  } catch {
    return null;
  }
}

export async function setStoredToken(token: string | null): Promise<void> {
  if (token) {
    await SecureStore.setItemAsync(TOKEN_KEY, token);
  } else {
    await SecureStore.deleteItemAsync(TOKEN_KEY);
  }
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {},
  timeoutMs = 10000,
): Promise<{ success: boolean; data?: T; error?: { code: string; message: string } }> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const token = await getStoredToken();
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string>),
    };
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    const res = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers,
      signal: controller.signal,
    });
    const json = await res.json();
    return json;
  } catch (err) {
    if (path.startsWith('/content/') && (!options.method || options.method === 'GET')) {
      const slug = decodeURIComponent(path.replace('/content/', '').split('?')[0]);
      const found = MOCK_ARTICLES.find((a) => a.slug === slug);
      if (found) return { success: true, data: found as unknown as T };
    }
    if (path.startsWith('/content') && (!options.method || options.method === 'GET')) {
      return { success: true, data: filterMockArticles({ limit: 20 }) as unknown as T };
    }
    if (path === '/submissions' && options.method === 'POST') {
      return { success: true, data: { id: `sub-${Date.now()}`, status: 'PENDING' } as unknown as T };
    }
    return {
      success: false,
      error: {
        code: 'NETWORK_ERROR',
        message: err instanceof Error ? err.message : 'Network request failed',
      },
    };
  } finally {
    clearTimeout(timer);
  }
}
