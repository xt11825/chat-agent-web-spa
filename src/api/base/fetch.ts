import type { BaseRequest } from '../interfaces';

interface Request<T> extends BaseRequest<T> {
  apiName?: string;
  httpMethod?: 'GET' | 'POST' | 'PUT' | 'DELETE';
}

const buildUrl = (
  path: string,
  queryParams?: Record<string, unknown>,
): string => {
  if (!queryParams) return path;

  const searchParams = new URLSearchParams();
  Object.entries(queryParams).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      searchParams.append(key, String(value));
    }
  });

  return `${path}?${searchParams.toString()}`;
};

const handleResponse = async <R>(res: Response): Promise<R> => {
  const data: R = await res.json().catch(() => ({}) as R);

  if (!res.ok) {
    throw new Error(
      `Request failed with status ${res.status}: ${JSON.stringify(data)}`,
    );
  }

  return data;
};

const requestWrapper = async <R>(fn: () => Promise<R>): Promise<R> => fn();

const request = async <T, R>(req: Request<T>): Promise<R> =>
  requestWrapper(async () => {
    const url = buildUrl(req.path, req.queryParams);

    const options: RequestInit = {
      method: req.httpMethod ?? 'GET',
      headers: {
        ...(req.httpMethod !== 'GET' && { 'Content-Type': 'application/json' }),
        ...req.headers,
      },
      body:
        req.httpMethod && ['POST', 'PUT'].includes(req.httpMethod)
          ? JSON.stringify(req.data)
          : undefined,
    };

    const res = await fetch(url, { cache: 'force-cache', ...options });
    return handleResponse<R>(res);
  });

interface ApiCancel {
  promise: Promise<unknown>;
  message?: string;
}

const cancel = async ({ promise, message }: ApiCancel): Promise<void> => {
  // TODO: controller.abort();
  console.log(promise, message);
};

export const API = {
  get: <T, R>(req: Request<T>) => request<T, R>({ ...req, httpMethod: 'GET' }),
  post: <T, R>(req: Request<T>) =>
    request<T, R>({ ...req, httpMethod: 'POST' }),
  put: <T, R>(req: Request<T>) => request<T, R>({ ...req, httpMethod: 'PUT' }),
  del: <T, R>(req: Request<T>) =>
    request<T, R>({ ...req, httpMethod: 'DELETE' }),
  cancel,
};
