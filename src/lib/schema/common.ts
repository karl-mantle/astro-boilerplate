import { siteOptions, socialLinks } from "~/site.config";
import astroConfig from "astro.config.mjs";

export function getCommonStructuredData() {
  const ids = {
    website: `${astroConfig.site}#website`,
    organization: `${astroConfig.site}#organization`,
    logo: `${astroConfig.site}#logo`,
    ogImage: `${astroConfig.site}#og-image`,
  };

  const nodes = [
    {
      "@type": "WebSite",
      "@id": ids.website,
      inLanguage: siteOptions.locale,
      url: astroConfig.site,
      name: siteOptions.name,
      description: siteOptions.siteDescription,
      publisher: { "@id": ids.organization },
      potentialAction: [
        {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${astroConfig.site}/search?q={search_term_string}`,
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
      url: astroConfig.site,
      logo: {
        "@type": "ImageObject",
        "@id": ids.logo,
        url: `${astroConfig.site}/logo.webp`,
        contentUrl: `${astroConfig.site}/logo.webp`,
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
      url: `${astroConfig.site}/opengraph.webp`,
      contentUrl: `${astroConfig.site}/opengraph.webp`,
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
