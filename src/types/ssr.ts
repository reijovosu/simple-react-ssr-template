export type RenderFn = (
  url: string,
  origin: string,
) => {
  html: string;
  status: number;
  head: string;
  hydrationData?: any;
};
