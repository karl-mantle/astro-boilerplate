export type PostTerm = {
  count?: number;
  label: string;
  slug: string;
  taxonomy: string;
};

export type Metadata = {
  canonical?: string;
  description: string;
  noindex?: boolean;
  schema: string;
  seoTitle?: string;
  title: string;
};
