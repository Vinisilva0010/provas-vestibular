import { apiHeaders, examListPayload } from "@/lib/api";
import { getDataset } from "@/lib/data/get-dataset";

export async function GET() {
  return Response.json(examListPayload(await getDataset()), { headers: apiHeaders });
}
