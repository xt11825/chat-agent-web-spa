import type { BaseRequest } from '../interfaces';

import { API as FetchApi } from './fetch';

enum Infrastructure {
  // HttpApi = 'HttpApi',
  FetchApi = 'FetchApi',
}

interface Request<T> extends BaseRequest<T> {
  apiName: string;
  infrastructure?: keyof typeof Infrastructure;
}

type RequestDelete<T> = Pick<
  Request<T>,
  'apiName' | 'path' | 'headers' | 'actionName' | 'infrastructure'
>;

const facade = (infrastructure: keyof typeof Infrastructure) =>
  infrastructure === Infrastructure.FetchApi ? FetchApi : FetchApi;

const getFacade = async <T, R>(request: Request<T>): Promise<R> => {
  const { infrastructure = Infrastructure.FetchApi, ...all } = request;
  return await facade(infrastructure).get<T, R>(all);
};

const postFacade = async <T, R>(request: Request<T>): Promise<R> => {
  const { infrastructure = Infrastructure.FetchApi, ...all } = request;
  return await facade(infrastructure).post<T, R>(all);
};

const putFacade = async <T, R>(request: Request<T>): Promise<R> => {
  const { infrastructure = Infrastructure.FetchApi, ...all } = request;
  return await facade(infrastructure).put<T, R>(all);
};

const delFacade = async <T, R>(request: RequestDelete<T>): Promise<R> => {
  const { infrastructure = Infrastructure.FetchApi, ...all } = request;
  return await facade(infrastructure).del<T, R>(all);
};

const cancelFacade = async (request: {
  promise: Promise<unknown>;
  message?: string;
  infrastructure?: keyof typeof Infrastructure;
}): Promise<void> => {
  const { infrastructure = Infrastructure.FetchApi, ...all } = request;
  return await facade(infrastructure).cancel(all);
};

export const API = {
  get: getFacade,
  post: postFacade,
  put: putFacade,
  del: delFacade,
  cancel: cancelFacade,
};
