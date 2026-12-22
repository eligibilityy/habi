import { searchSite } from "@/lib/search";

export async function GET(request: Request) {
  const query = new URL(request.url).searchParams.get("query")?.trim();
  return Response.json(query ? await searchSite(query) : []);
}
