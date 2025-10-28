export interface BaseRequest<T> {
  path: string;
  headers?: HeadersInit;
  data?: T;
  queryParams?: Record<string, unknown>;
  actionName?: string;
  sendSignal?: (signal: Promise<unknown>) => void;
}
