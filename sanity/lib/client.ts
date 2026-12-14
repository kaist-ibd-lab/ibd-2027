import { createClient, type QueryParams } from "next-sanity";
import { apiVersion, dataset, projectId, isSanityConfigured } from "../env";

export const client = createClient({
  projectId: projectId || "placeholder",
  dataset,
  apiVersion,
  useCdn: true,
});

/**
 * GROQ 쿼리를 실행합니다. Sanity가 설정되지 않았거나 결과가 비어 있거나
 * 요청이 실패하면 fallback을 돌려줘서 사이트가 깨지지 않게 합니다.
 */
export async function sanityFetch<T>(
  query: string,
  fallback: T,
  params: QueryParams = {},
): Promise<T> {
  if (!isSanityConfigured) return fallback;
  try {
    const data = await client.fetch<T>(query, params, {
      next: { revalidate: 60 },
    });
    if (data == null || (Array.isArray(data) && data.length === 0)) return fallback;
    return data;
  } catch (error) {
    console.error("[sanity] fetch failed:", error);
    return fallback;
  }
}
