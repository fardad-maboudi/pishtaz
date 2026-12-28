import {
  boolean,
  integer,
  jsonb,
  pgTable,
  serial,
  text,
  timestamp,
} from "drizzle-orm/pg-core";

export type ProductGroup = { title: string; image?: string };
export type ArticleBlock = { h?: string; p?: string[]; list?: string[] };

export const categories = pgTable("categories", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  shortTitle: text("short_title").notNull(),
  summary: text("summary").notNull(),
  intro: text("intro").notNull(),
  image: text("image").notNull(),
  secondaryImage: text("secondary_image").notNull(),
  groups: jsonb("groups").$type<ProductGroup[]>().notNull(),
  infoTitle: text("info_title").notNull(),
  infoPoints: jsonb("info_points").$type<string[]>().notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const brands = pgTable("brands", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  nameFa: text("name_fa").notNull(),
  intro: text("intro").notNull(),
  focus: text("focus").notNull(),
  featured: boolean("featured").notNull().default(false),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  categoryId: integer("category_id")
    .notNull()
    .references(() => categories.id),
  brandId: integer("brand_id").references(() => brands.id),
  groupTitle: text("group_title").notNull(),
  summary: text("summary").notNull(),
  description: text("description").notNull(),
  images: jsonb("images").$type<string[]>().notNull(),
  specs: jsonb("specs").$type<{ label: string; value: string }[]>().notNull(),
  features: jsonb("features").$type<string[]>().notNull(),
  price: integer("price"),
  featured: boolean("featured").notNull().default(false),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const articles = pgTable("articles", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  excerpt: text("excerpt").notNull(),
  category: text("category").notNull(),
  image: text("image").notNull(),
  readingMinutes: integer("reading_minutes").notNull(),
  featured: boolean("featured").notNull().default(false),
  content: jsonb("content").$type<ArticleBlock[]>().notNull(),
  publishedAt: timestamp("published_at").notNull(),
});

export const inquiries = pgTable("inquiries", {
  id: serial("id").primaryKey(),
  type: text("type").notNull(),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  subject: text("subject"),
  interest: text("interest"),
  message: text("message"),
  source: text("source"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});
