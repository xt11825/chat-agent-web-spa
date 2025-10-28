import type { DynamicContentResponse, DynamicData } from '../interfaces';

import { API } from '../base';
import { ContentStackApi, ENDPOINT_BASE } from '../toolbox/constants';

export const useDynamicContentService = () => {
  const useGetContentData = async <T>(
    contentTypeId: string,
    url?: string | undefined,
  ): Promise<DynamicData<T>> => {
    const { payload } = await API.get<unknown, DynamicContentResponse<T>>({
      apiName: '',
      path: `${ENDPOINT_BASE.API_CANAL_CONTENT}${ContentStackApi.GET_ENTRIES.replace(
        '{contentTypeId}',
        contentTypeId,
      )}`,
      queryParams: {
        app: 'web_publica',
        ...(url ? { url } : {}),
      },
      headers: {
        'x-api-key': String(ContentStackApi.API_KEY_CONTENT_STACK),
        dateTime: new Date().toISOString(),
      },
      infrastructure: 'FetchApi',
    });

    return payload.content;
  };

  return {
    useGetContentData,
  };
};
