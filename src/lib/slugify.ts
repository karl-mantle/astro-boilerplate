import ogSlugify from "slugify";

type SlugifyOptions = Exclude<Parameters<typeof ogSlugify>[1], string | undefined>;

export function slugify(text: string, options?: SlugifyOptions): string {
  return ogSlugify(text, {
    lower: true,
    strict: true,
    ...options,
  });
}
