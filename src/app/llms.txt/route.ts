import { getDataset } from "@/lib/data/get-dataset";
import { buildLlmsTxt } from "@/lib/llms";
import { resolveSiteUrl } from "@/lib/site-url";

export async function GET() {
  const body = buildLlmsTxt(await getDataset(), resolveSiteUrl(process.env), false);
  // noindex: the file repeats the exam pages, and Google advises keeping it
  // out of search results so it never competes with the real pages.
  return new Response(body, {
    headers: { "Content-Type": "text/markdown; charset=utf-8", "X-Robots-Tag": "noindex" },
  });
}
