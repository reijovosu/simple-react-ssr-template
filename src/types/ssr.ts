export type RenderFn = (url: string) => {
  html: string;
  status: number;
  head: string;
  initialData?: Record<string, any>;
};
