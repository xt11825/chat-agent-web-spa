export const ENDPOINT_BASE = {
  API_CANAL_CONTENT: import.meta.env.CONTENTSTACK_API_BASE,
};

export const ENDPOINT_API_KEY = {
  API_KEY_CONTENT_STACK: import.meta.env.CONTENTSTACK_API_KEY_AGENTIC,
};

export const ContentStackApi = {
  GET_ENTRIES: '/content/{contentTypeId}',
  API_KEY_CONTENT_STACK: ENDPOINT_API_KEY.API_KEY_CONTENT_STACK,
};
