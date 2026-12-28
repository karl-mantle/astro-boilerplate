import type { PostTerm } from "~/types";
import { getCollection } from "astro:content";
import { slugify } from "~/lib/slugify";

export const getPosts = async () => {
  return (await getCollection("posts"))
    .filter((entry) => !entry.data.draft)
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
};

export type PostsQuery = {
  category?: string;
  tag?: string;
  exclude?: string;
  max?: number;
};

export const queryPosts = async ({ category, tag, exclude, max }: PostsQuery = {}) => {
  const categorySlug = category && slugify(category);
  const tagSlug = tag && slugify(tag);

  return (await getPosts())
    .filter((entry) => !categorySlug || slugify(entry.data.category) === categorySlug)
    .filter((entry) => !tagSlug || entry.data.tags.some((t) => slugify(t) === tagSlug))
    .filter((entry) => !exclude || entry.data.slug !== exclude)
    .slice(0, max);
};

export const getCategories = async (): Promise<PostTerm[]> => {
  const posts = await getPosts();
  const categories = new Set(posts.map((entry) => entry.data.category));

  const categoriesArray = Array.from(categories).map((category) => ({
    label: category,
    slug: slugify(category),
    taxonomy: "category",
  }));

  return categoriesArray.sort((a, b) => a.label.localeCompare(b.label));
};

export const getTags = async (): Promise<PostTerm[]> => {
  const posts = await getPosts();
  const tags = new Set(posts.flatMap((entry) => entry.data.tags));

  const tagsArray = Array.from(tags).map((tag) => ({
    label: tag,
    slug: slugify(tag),
    taxonomy: "tag",
  }));

  return tagsArray.sort((a, b) => a.label.localeCompare(b.label));
};

export const getTerms = async (): Promise<PostTerm[]> => {
  const postsCategories = await getCategories();
  const postsTags = await getTags();
  const postsTermsArray = postsCategories.concat(postsTags);

  return postsTermsArray.sort((a, b) => a.label.localeCompare(b.label));
};

export const countTags = async (): Promise<PostTerm[]> => {
  const posts = await getPosts();
  const postsTagList: { label: string; count: number }[] = [];

  posts.forEach((post) => {
    post.data.tags.forEach((tag: string) => {
      const existing = postsTagList.find((t) => t.label === tag);
      if (existing) {
        existing.count += 1;
      } else {
        postsTagList.push({ label: tag, count: 1 });
      }
    });
  });

  const postsTagsArray = postsTagList.map(
    (tag): PostTerm => ({
      count: tag.count,
      label: tag.label,
      slug: slugify(tag.label),
      taxonomy: "tag",
    }),
  );

  return postsTagsArray.sort((a, b) => a.label.localeCompare(b.label));
};
