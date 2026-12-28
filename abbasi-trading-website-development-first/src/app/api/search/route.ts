import { suggest } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const q = new URL(req.url).searchParams.get("q")?.trim() ?? "";
  if (q.length < 2) {
    return Response.json({ products: [], categories: [], brands: [] });
  }
  try {
    return Response.json(await suggest(q.slice(0, 60)));
  } catch {
    return Response.json({ products: [], categories: [], brands: [] }, { status: 500 });
  }
}
