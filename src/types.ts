export type PostTerm = {
  count?: number;
  label: string;
  slug: string;
  taxonomy: string;
};

export type Schema = "webpage" | "collectionPage" | "searchResultsPage" | "article";

export type Metadata = {
  canonical?: string;
  description: string;
  noindex?: boolean;
  schema: Schema;
  seoTitle?: string;
  title: string;
};
