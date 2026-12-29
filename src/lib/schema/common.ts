import { siteOptions, socialLinks } from "~/site.config";
import { siteUrl } from "~/lib/urls";

export function getCommonStructuredData() {
  const ids = {
    website: siteUrl("#website"),
    organization: siteUrl("#organization"),
    logo: siteUrl("#logo"),
    ogImage: siteUrl("#og-image"),
  };

  const nodes = [
    {
      "@type": "WebSite",
      "@id": ids.website,
      inLanguage: siteOptions.locale,
      url: siteUrl(),
      name: siteOptions.name,
      description: siteOptions.siteDescription,
      publisher: { "@id": ids.organization },
      potentialAction: [
        {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: siteUrl("search?q={search_term_string}"),
          },
          "query-input": {
            "@type": "PropertyValueSpecification",
            valueRequired: true,
            valueName: "search_term_string",
          },
        },
      ],
      sameAs: socialLinks.map((s) => s.href).filter((href) => !href.endsWith(".xml")) ?? [],
    },

    {
      "@type": "Organization",
      "@id": ids.organization,
      name: siteOptions.name,
      url: siteUrl(),
      logo: {
        "@type": "ImageObject",
        "@id": ids.logo,
        url: siteUrl("logo.webp"),
        contentUrl: siteUrl("logo.webp"),
        width: 512,
        height: 512,
        inLanguage: siteOptions.locale,
        caption: `${siteOptions.name} logo`,
      },
      image: {
        "@id": ids.logo,
      },
    },

    {
      "@type": "ImageObject",
      "@id": ids.ogImage,
      inLanguage: siteOptions.locale,
      url: siteUrl("opengraph.webp"),
      contentUrl: siteUrl("opengraph.webp"),
      width: 1200,
      height: 630,
      caption: `${siteOptions.name} opengraph image`,
    },
  ];

  return {
    ids,
    nodes,
  };
}
