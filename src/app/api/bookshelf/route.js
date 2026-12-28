import { listBooks } from "@/lib/bookshelf-store";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    return Response.json(await listBooks(), { headers: { "Cache-Control": "no-store" } });
  } catch {
    return Response.json({ error: "The bookshelf is unavailable." }, { status: 503 });
  }
}
