import "server-only";
import { decode } from "html-entities";

export type Locale = "en" | "es";

const API_URL = (process.env.NEXT_PUBLIC_API_URL)?.replace(/\/+$/, "");

const PAGE_SIZE = 6;
const REVALIDATE_SECONDS = 62000;

const LANGUAGE_CATEGORIES: Record<Locale, number> = {
  en: 2,
  es: 3,
};

const LIST_FIELDS = [
  "id",
  "slug",
  "date",
  "title",
  "excerpt",
  "acf",
  "featured_media",
  "_links",
  "_embedded",
].join(",");

const DETAIL_FIELDS = [
  "id",
  "slug",
  "date",
  "title",
  "content",
  "excerpt",
  "acf",
  "featured_media",
  "_links",
  "_embedded",
].join(",");


interface WordPressPost {
  id: number;
  slug: string;
  date: string;
  title: { rendered: string };
  content?: { rendered: string };
  excerpt?: { rendered: string };
  acf?: {
    description?: string;
    seo_title?: string;
    seo_description?: string;
    keywords?: string;
    translation?: number | false | null;
  };
  _embedded?: {
    "wp:featuredmedia"?: Array<{
      source_url?: string;
      alt_text?: string;
    }>;
  };
}


export interface BlogCard {
  id: string;
  slug: string;
  title: string;
  description: string;
  keywords: string;
  coverImage: string;
  altImage: string;
  date: string;
}

export interface BlogDetail extends BlogCard {
  content: string;
  seoTitle: string;
  seoDescription: string;
  translationId: number | null;
}

export interface PaginatedBlogCards {
  cards: BlogCard[];
  total: number;
  totalPages: number;
  currentPage: number;
  hasMore: boolean;
}

interface WordPressResult<T> {
  posts: T[];
  total: number;
  totalPages: number;
}



function cleanText(value = ""): string {
  return decode(value.replace(/<[^>]*>/g, "")).trim();
}


function normalizePage(value: number): number {
  return Number.isFinite(value) ? Math.max(1, Math.floor(value)) : 1;
}


function normalizePageSize(value: number): number {
  return Number.isFinite(value) ? Math.min(100, Math.max(1, Math.floor(value))) : PAGE_SIZE;
}


// FETCH COMMUN AVEC CACHE ISR
async function fetchPosts<T>(locale: Locale,params: Record<string, string>,tags: string[] = [],): Promise<WordPressResult<T>> {

  const category = LANGUAGE_CATEGORIES[locale];

  if (!category) {
    throw new Error(`Unsupported locale: ${locale}`);
  }

  const query = new URLSearchParams({...params,status: "publish",categories: String(category),});

  const url = `${API_URL}/posts?${query.toString()}`;

  const response = await fetch(url, {
    next: {
      revalidate: REVALIDATE_SECONDS,
      tags: ["blogs", `blogs:${locale}`, ...tags],
    },
  });

  if (!response.ok) {
    if (response.status === 400 && params.page) {
      const error = await response.clone().json().catch(() => null);

      if (error?.code === "rest_post_invalid_page_number") {
        return { posts: [], total: 0, totalPages: 0 };
      }
    }
    throw new Error(`WordPress API error: ${response.status} (${locale})`);
  }

  const posts = (await response.json()) as T[];

  return {
    posts,
    total: Number(response.headers.get("X-WP-Total") ?? 0),
    totalPages: Number(response.headers.get("X-WP-TotalPages") ?? 0),
  };
}


// TRANSFORMATION FRONTEND

function toBlogCard(post: WordPressPost): BlogCard {

  const image = post._embedded?.["wp:featuredmedia"]?.[0];
  const title = cleanText(post.title.rendered);
  const description = post.acf?.description?.trim() || cleanText(post.excerpt?.rendered);

  return {
    id: String(post.id),
    slug: post.slug,
    title,
    description,
    keywords: post.acf?.keywords ?? "",
    coverImage: image?.source_url ?? "",
    altImage: image?.alt_text || title,
    date: post.date,
  };
}


// 1. BLOG LISTING + PAGINATION

export async function getBlogCards(locale: Locale,pageNumber = 1,pageSize = PAGE_SIZE,): Promise<PaginatedBlogCards> {

  const page = normalizePage(pageNumber);
  const limit = normalizePageSize(pageSize);

  const result = await fetchPosts<WordPressPost>(
    locale,
    {page: String(page),per_page: String(limit),orderby: "date",order: "desc",_embed: "wp:featuredmedia",_fields: LIST_FIELDS,},
    [`blogs:${locale}:listing`],
  );

  return {
    cards: result.posts.map(toBlogCard),
    total: result.total,
    totalPages: result.totalPages,
    currentPage: page,
    hasMore: page < result.totalPages,
  };
}


// 2. BLOG DETAIL BY SLUG

export async function getBlogDetail(locale: Locale,slug: string,): Promise<BlogDetail | null> {

  const normalizedSlug = slug.trim();

  if (!normalizedSlug) return null;

  const result = await fetchPosts<WordPressPost>(
    locale,
    {slug: normalizedSlug,per_page: "1",_embed: "wp:featuredmedia",_fields: DETAIL_FIELDS, },
    [`blog:${locale}:${normalizedSlug}`],
  );

  const post = result.posts[0];

  if (!post) return null;

  const card = toBlogCard(post);

  return {
    ...card,
    content: post.content?.rendered ?? "",
    seoTitle: post.acf?.seo_title || card.title,
    seoDescription: post.acf?.seo_description || card.description,
    translationId:
      typeof post.acf?.translation === "number" ? post.acf.translation : null,
  };
}


// 3. ALL SLUGS FOR SITEMAP

export async function getAllBlogSlugs(locale: Locale): Promise<string[]> {

  const slugs = new Set<string>();

  let page = 1;
  let totalPages = 1;

  do {
    const result = await fetchPosts<{ slug: string }>(
      locale,
      { page: String(page), per_page: "100", orderby: "id", order: "asc", _fields: "slug",},
      [`blogs:${locale}:slugs`],
    );

    for (const post of result.posts) {
      if (post.slug) slugs.add(post.slug);
    }

    totalPages = result.totalPages;
    page++;
  } while (page <= totalPages);

  return [...slugs];
}


// 4. ALTERNATE SLUGS (EN / ES)

export async function getAlternateSlugs(locale: Locale,slug: string,): Promise<Record<Locale, string> | null> {

  const current = await getBlogDetail(locale, slug);

  if (!current?.translationId) return null;

  const otherLocale: Locale = locale === "en" ? "es" : "en";

  const result = await fetchPosts<{id: number;slug: string;}>(otherLocale,
    {include: String(current.translationId),per_page: "1",_fields: "id,slug", },
    [`blog:translation:${current.translationId}`],
  );

  const translated = result.posts.find((post) => post.id === current.translationId,);

  if (!translated) return null;

  return locale === "en" ? { en: current.slug, es: translated.slug } : { en: translated.slug, es: current.slug };
}
