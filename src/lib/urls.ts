const site = import.meta.env.SITE;

export const siteUrl = (path = "") => new URL(path, site);

export const currentUrl = (url: URL, slug: string) => new URL(slug, url);

// posts
export const postsPath = (slug?: string) => (slug ? `/posts/${slug}/` : "/posts/");
export const postsCategoryPath = (slug: string) => `/posts/category/${slug}/`;
export const postsTagPath = (slug: string) => `/posts/tag/${slug}/`;
