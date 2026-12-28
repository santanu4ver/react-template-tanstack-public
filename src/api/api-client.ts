export interface ApiClientConfig extends Omit<RequestInit, 'body' | 'headers'> {
  body?: unknown;
  headers?: Record<string, string>;
}
const BASE_URL = 'https://jsonplaceholder.typicode.com';

export async function apiClient<T>(
  endpoint: string,
  { body, headers, ...customConfig }: ApiClientConfig = {},
): Promise<T> {
  const config: RequestInit = {
    method: body !== undefined ? 'POST' : 'GET',
    ...customConfig,
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
  };

  if (body !== undefined) {
    config.body = JSON.stringify(body);
  }

  const response = await fetch(`${BASE_URL}/${endpoint}`, config);
  if (response.status === 204) return null as T;

  const data: unknown = await response.json().catch(() => null);
  console.log(data);
  if (!response.ok) {
    throw new Error(
      `Request failed: ${response.status} ${response.statusText}`,
    );
  }

  return data as T;
}

// shorthand methods for clean calls
apiClient.get = <T>(endpoint: string, config?: Omit<ApiClientConfig, 'body'>) =>
  apiClient<T>(endpoint, { ...config, method: 'GET' });

apiClient.post = <T>(
  endpoint: string,
  body?: unknown,
  config?: Omit<ApiClientConfig, 'body'>,
) => apiClient<T>(endpoint, { ...config, method: 'POST', body });

apiClient.put = <T>(
  endpoint: string,
  body?: unknown,
  config?: Omit<ApiClientConfig, 'body'>,
) => apiClient<T>(endpoint, { ...config, method: 'PUT', body });

apiClient.patch = <T>(
  endpoint: string,
  body?: unknown,
  config?: Omit<ApiClientConfig, 'body'>,
) => apiClient<T>(endpoint, { ...config, method: 'PATCH', body });

apiClient.delete = <T>(
  endpoint: string,
  config?: Omit<ApiClientConfig, 'body'>,
) => apiClient<T>(endpoint, { ...config, method: 'DELETE' });
