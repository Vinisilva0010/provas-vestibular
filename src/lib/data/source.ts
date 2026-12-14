import "server-only";
import { DatasetError, isValidRa, isValidReference } from "./technoworks";

export type DataSource =
  | { kind: "fixture" }
  | { kind: "preview" }
  | { kind: "technoworks"; ra: string; indexRef: string };

/**
 * Where the site reads its data from. The signed test fixture exists for
 * automated tests, and the preview (built by `npm run data:preview` from the
 * data folder) for looking at every exam locally. Both are signed with the
 * public test key, so both are refused on the production deployment.
 * Error messages name the variable but never print its value.
 */
export function resolveDataSource(env: Record<string, string | undefined>): DataSource {
  if (env.PVB_DATA_SOURCE === "fixture" || env.PVB_DATA_SOURCE === "preview") {
    if (env.VERCEL_ENV === "production") {
      throw new DatasetError(`The ${env.PVB_DATA_SOURCE} data cannot be used in production.`);
    }
    return { kind: env.PVB_DATA_SOURCE };
  }
  if (env.PVB_DATA_SOURCE !== undefined && env.PVB_DATA_SOURCE !== "technoworks") {
    throw new DatasetError('PVB_DATA_SOURCE must be "technoworks", "fixture" or "preview".');
  }

  const ra = env.PVB_TECHNOWORKS_RA?.trim() ?? "";
  const indexRef = env.PVB_INDEX_REF?.trim() ?? "";
  if (!isValidRa(ra)) {
    throw new DatasetError("PVB_TECHNOWORKS_RA is missing or invalid.");
  }
  if (!isValidReference(indexRef)) {
    throw new DatasetError("PVB_INDEX_REF is missing or invalid.");
  }
  return { kind: "technoworks", ra, indexRef };
}
