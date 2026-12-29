import type { CollectionEntry } from "astro:content";
import type { Metadata } from "~/types";
import { siteOptions } from "~/site.config";
import { siteUrl, currentUrl } from "~/lib/urls";
import { getCommonStructuredData } from "~/lib/schema/common";

export function createWebpage(metadata: Metadata, url: URL, entry?: CollectionEntry<"pages">) {
  const { ids: commonIds, nodes: commonNodes } = getCommonStructuredData();

  const ids = {
    webpage: currentUrl(url, "#webpage"),
    /* breadcrumb: `${canonicalUrl}#breadcrumb`, */
    primaryImage: currentUrl(url, "#primary-image"),
  };

  const pageImage = entry?.data.image
    ? {
        "@type": "ImageObject",
        "@id": ids.primaryImage,
        inLanguage: siteOptions.locale,
        url: siteUrl(entry.data.image.src.src),
        contentUrl: siteUrl(entry.data.image.src.src),
        caption: entry.data.image.alt,
        width: entry.data.image.src.width,
        height: entry.data.image.src.height,
      }
    : undefined;

  return {
    "@context": "https://schema.org",
    "@graph": [
      ...commonNodes,

      {
        "@type": "WebPage",
        "@id": ids.webpage,
        inLanguage: siteOptions.locale,
        url: url,
        name: metadata.title,
        description: metadata.description,
        isPartOf: { "@id": commonIds.website },
        /* breadcrumb: { "@id": ids.breadcrumb }, */
        primaryImageOfPage: pageImage ? { "@id": ids.primaryImage } : { "@id": commonIds.ogImage },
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

      ...(pageImage ? [pageImage] : []),
    ],
  };
}

export default { createWebpage };
