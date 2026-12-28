import { db } from "@/db";
import { articles, brands, categories, products } from "@/db/schema";
import { seedArticles, seedBrands, seedCategories, seedProducts } from "@/db/seed-data";

export async function seed() {
  await db.delete(products);
  await db.delete(brands);
  await db.delete(categories);
  await db.delete(articles);

  await db.insert(categories).values(
    seedCategories.map((category) => ({
      slug: category.slug,
      title: category.title,
      subtitle: category.subtitle,
      description: category.description,
      intro: category.intro,
      image: category.image,
      order: category.order,
      groups: category.groups,
    })),
  );

  await db.insert(brands).values(
    seedBrands.map((brand) => ({
      slug: brand.slug,
      name: brand.name,
      nameFa: brand.nameFa,
      origin: brand.origin ?? null,
      field: brand.field,
      description: brand.description,
      featured: brand.featured,
      order: brand.order,
    })),
  );

  await db.insert(products).values(
    seedProducts.map((product) => ({
      slug: product.slug,
      name: product.name,
      brandSlug: product.brandSlug,
      categorySlug: product.categorySlug,
      shortDescription: product.shortDescription,
      description: product.description,
      features: product.features,
      specs: product.specs,
      applications: product.applications,
      groups: product.groups,
      featured: product.featured,
      order: product.order,
    })),
  );

  await db.insert(articles).values(
    seedArticles.map((article) => ({
      slug: article.slug,
      title: article.title,
      excerpt: article.excerpt,
      body: article.body,
      topic: article.topic,
      cover: article.cover,
      readingMinutes: article.readingMinutes,
      featured: article.featured,
      publishedAt: new Date(article.publishedAt),
    })),
  );

  return {
    categories: seedCategories.length,
    brands: seedBrands.length,
    products: seedProducts.length,
    articles: seedArticles.length,
  };
}

const isDirectRun = process.argv[1]?.includes("seed");

if (isDirectRun) {
  seed()
    .then((result) => {
      console.log("seeded", result);
      process.exit(0);
    })
    .catch((error) => {
      console.error(error);
      process.exit(1);
    });
}
