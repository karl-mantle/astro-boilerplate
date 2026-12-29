export type PostTerm = {
  count?: number;
  label: string;
  slug: string;
  taxonomy: string;
};

export type Metadata = {
  canonical?: string;
  description: string;
  schema: string;
  title: string;
};
