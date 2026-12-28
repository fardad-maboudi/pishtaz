import { getCategories } from "@/lib/data";

export async function getNavCategories() {
  return getCategories();
}
