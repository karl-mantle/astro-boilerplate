import type { Page } from "astro";
import type { Metadata } from "~/types";
import { siteOptions } from "~/site.config";
import { getCommonStructuredData } from "~/lib/schema/common";
import astroConfig from "astro.config.mjs";

export function createCollectionPage(metadata: Metadata, url: URL, page?: Page) {
  const { ids: commonIds, nodes: commonNodes } = getCommonStructuredData();

  const ids = {
    webpage: `${url}#webpage`,
    /* breadcrumb: `${url}#breadcrumb`, */
    itemList: `${url}#item-list`,
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      ...commonNodes,

      {
        "@type": "CollectionPage",
        "@id": ids.webpage,
        inLanguage: siteOptions.locale,
        url: url,
        name: metadata.title,
        description: metadata.description,
        isPartOf: { "@id": commonIds.website },
        /* breadcrumb: { "@id": ids.breadcrumb }, */
        primaryImageOfPage: { "@id": commonIds.ogImage },
        mainEntity: { "@id": ids.itemList },
      },

      // TODO
      /* {
        "@type": "BreadcrumbList",
        "@id": ids.breadcrumb,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: generalConfig.url },
          { "@type": "ListItem", position: 2, name: entry.data.title, item: canonicalUrl },
        ],
      }, */

      {
        "@type": "ItemList",
        "@id": ids.itemList,
        name: metadata.title,
        numberOfItems: page ? page.data.length : undefined,
        itemListElement: page
          ? page.data.map((p, i) => ({
              "@type": "ListItem",
              position: i + 1,
              url: `${astroConfig.site}/posts/${p.data.slug}/`,
              name: p.data.title,
            }))
          : undefined,
      },
    ],
  };
}

export default { createCollectionPage };
