import { getDataset } from "@/lib/data/get-dataset";
import { buildLlmsTxt } from "@/lib/llms";
import { resolveSiteUrl } from "@/lib/site-url";

export async function GET() {
  const body = buildLlmsTxt(await getDataset(), resolveSiteUrl(process.env), false);
  return new Response(body, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
