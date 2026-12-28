import {
  boolean,
  integer,
  jsonb,
  pgTable,
  serial,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";

export const categories = pgTable("categories", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 96 }).notNull().unique(),
  title: varchar("title", { length: 160 }).notNull(),
  subtitle: varchar("subtitle", { length: 240 }),
  description: text("description").notNull(),
  intro: text("intro"),
  image: varchar("image", { length: 240 }),
  order: integer("order").notNull().default(0),
  groups: jsonb("groups").$type<string[]>().notNull().default([]),
});

export const brands = pgTable("brands", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 96 }).notNull().unique(),
  name: varchar("name", { length: 120 }).notNull(),
  nameFa: varchar("name_fa", { length: 120 }).notNull(),
  origin: varchar("origin", { length: 120 }),
  field: varchar("field", { length: 200 }),
  description: text("description").notNull(),
  featured: boolean("featured").notNull().default(false),
  order: integer("order").notNull().default(0),
});

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 140 }).notNull().unique(),
  name: varchar("name", { length: 220 }).notNull(),
  brandSlug: varchar("brand_slug", { length: 96 }),
  categorySlug: varchar("category_slug", { length: 96 }).notNull(),
  shortDescription: text("short_description").notNull(),
  description: text("description").notNull(),
  features: jsonb("features").$type<string[]>().notNull().default([]),
  specs: jsonb("specs").$type<{ label: string; value: string }[]>().notNull().default([]),
  applications: jsonb("applications").$type<string[]>().notNull().default([]),
  groups: jsonb("groups").$type<string[]>().notNull().default([]),
  featured: boolean("featured").notNull().default(false),
  order: integer("order").notNull().default(0),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const articles = pgTable("articles", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 140 }).notNull().unique(),
  title: varchar("title", { length: 240 }).notNull(),
  excerpt: text("excerpt").notNull(),
  body: text("body").notNull(),
  topic: varchar("topic", { length: 120 }).notNull(),
  cover: varchar("cover", { length: 240 }),
  readingMinutes: integer("reading_minutes").notNull().default(5),
  featured: boolean("featured").notNull().default(false),
  publishedAt: timestamp("published_at").notNull().defaultNow(),
});

export const inquiries = pgTable("inquiries", {
  id: serial("id").primaryKey(),
  fullName: varchar("full_name", { length: 160 }).notNull(),
  phone: varchar("phone", { length: 40 }).notNull(),
  subject: varchar("subject", { length: 200 }),
  productInterest: varchar("product_interest", { length: 240 }),
  message: text("message").notNull(),
  source: varchar("source", { length: 120 }).notNull().default("website"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export type Category = typeof categories.$inferSelect;
export type Brand = typeof brands.$inferSelect;
export type Product = typeof products.$inferSelect;
export type Article = typeof articles.$inferSelect;
export type Inquiry = typeof inquiries.$inferSelect;
