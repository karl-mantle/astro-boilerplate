import type { Page } from "astro";
import type { CollectionEntry, DataEntryMap } from "astro:content";
import type { Metadata } from "~/types";
import { createWebpage } from "~/lib/schema/webpage";
import { createCollectionPage } from "~/lib/schema/collectionPage";
import { createSearchResultPage } from "~/lib/schema/searchResultsPage";
import { createArticle } from "~/lib/schema/article";

export function createStructuredData(
  metadata: Metadata,
  url: URL,
  entry?: DataEntryMap[keyof DataEntryMap][string],
  page?: Page,
) {
  let structuredData;
  switch (metadata.schema) {
    case "webpage":
      structuredData = createWebpage(metadata, url, entry as CollectionEntry<"pages">);
      break;
    case "collectionPage":
      structuredData = createCollectionPage(metadata, url, page);
      break;
    case "searchResultsPage":
      structuredData = createSearchResultPage(metadata, url);
      break;
    case "article":
      structuredData = createArticle(metadata, url, entry as CollectionEntry<"posts">);
      break;
    default:
      break;
  }
  return structuredData;
}

export default { createStructuredData };
