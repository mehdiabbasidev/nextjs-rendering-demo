import { DELAY_TIME, TIMEOUT } from "@/src/configs/delay-time";
import { sleep } from "@/src/lib/utils/sleep";

const API_BASE_URL = "https://664a2764a300e8795d412704.mockapi.io/api/";
const SERVER_DELAY_MS = DELAY_TIME;



export interface ServerFetchOptions extends RequestInit {
  revalidate?: number;
  tags?: string[];
  timeoutMs?: number;
  json?: unknown;
}


type NextFetchInit = RequestInit & {
  next?: { revalidate?: number; tags?: string[] };
};




export async function serverFetch<T>(
  endpoint: string,
  options: ServerFetchOptions = {}
): Promise<T> {

  await sleep(SERVER_DELAY_MS);

  const { revalidate, tags, timeoutMs = TIMEOUT, json, headers, ...init } = options;


  const next = ((revalidate !== undefined) || (tags && tags.length)) ? { revalidate, tags } : undefined;



  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);


  const finalHeaders = new Headers(headers);

  if (json !== undefined && !finalHeaders.has("Content-Type")) {
    finalHeaders.set("Content-Type", "application/json");
  }

  const url = API_BASE_URL + endpoint;

  try {
    const res = await fetch(
      url,
      {
        ...(init as NextFetchInit),
        ...(next ? { next } : {}),
        signal: controller.signal,
        headers: finalHeaders,
        body: json !== undefined ? JSON.stringify(json) : init.body,
      } as NextFetchInit);

    if (!res.ok) {
      let bodyText = "(no body)";
      try {
        bodyText = await res.text();
      } catch {

      }
      throw new Error(
        `serverFetch failed: ${res.status} ${res.statusText} → ${url}\n${bodyText}`
      );
    }

    return (await res.json()) as T;
  } finally {
    clearTimeout(timeout);
  }
}
