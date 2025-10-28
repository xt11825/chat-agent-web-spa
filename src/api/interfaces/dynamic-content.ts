export interface DynamicContentResponse<T> {
  payload: {
    content: DynamicData<T>;
  };
}

export type DynamicData<T> = T & {
  modular_blocks?: unknown[];
};
