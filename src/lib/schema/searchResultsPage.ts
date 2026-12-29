import type { Metadata } from "~/types";
import { siteOptions } from "~/site.config";
import { currentUrl } from "~/lib/urls";
import { getCommonStructuredData } from "~/lib/schema/common";

export function createSearchResultPage(metadata: Metadata, url: URL) {
  const { ids: commonIds, nodes: commonNodes } = getCommonStructuredData();

  const webpageId = currentUrl(url, "#webpage");

  return {
    "@context": "https://schema.org",
    "@graph": [
      ...commonNodes,

      {
        "@type": "SearchResultsPage",
        "@id": webpageId,
        inLanguage: siteOptions.locale,
        url: url,
        name: metadata.title,
        isPartOf: { "@id": commonIds.website },
        primaryImageOfPage: { "@id": commonIds.ogImage },
        about: { "@id": commonIds.website },
      },
    ],
  };
}

export default { createSearchResultPage };
