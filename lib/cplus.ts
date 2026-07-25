type CplusMethod = "GET" | "POST" | "PUT" | "DELETE";

type CplusQueryValue =
  | string
  | number
  | boolean
  | Array<string | number>
  | undefined
  | null;

type CplusRequestOptions = {
  method?: CplusMethod;
  body?: unknown;
  query?: Record<string, CplusQueryValue>;
  headers?: HeadersInit;
};

export class CplusError extends Error {
  status: number;
  payload: unknown;

  constructor(message: string, status: number, payload: unknown) {
    super(message);
    this.name = "CplusError";
    this.status = status;
    this.payload = payload;
  }
}

function getCplusConfig() {
  const baseUrl = process.env.CPLUS_API_BASE_URL;
  const apiKey = process.env.CPLUS_API_KEY;
  const ambiente = process.env.CPLUS_AMBIENTE;

  if (!baseUrl || !apiKey || !ambiente) {
    throw new Error(
      "Credenciais C-Plus ausentes. Configure CPLUS_API_BASE_URL, CPLUS_API_KEY e CPLUS_AMBIENTE.",
    );
  }

  return {
    baseUrl: baseUrl.replace(/\/$/, ""),
    apiKey,
    ambiente,
  };
}

function buildUrl(
  baseUrl: string,
  path: string,
  query?: CplusRequestOptions["query"],
) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = new URL(`${baseUrl}${normalizedPath}`);

  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value === undefined || value === null || value === "") continue;

      if (Array.isArray(value)) {
        for (const item of value) {
          url.searchParams.append(key, String(item));
        }
        continue;
      }

      url.searchParams.set(key, String(value));
    }
  }

  return url;
}

export async function cplusFetch<T = unknown>(
  path: string,
  options: CplusRequestOptions = {},
): Promise<T> {
  const { baseUrl, apiKey, ambiente } = getCplusConfig();
  const method = options.method ?? "GET";
  const url = buildUrl(baseUrl, path, options.query);

  const response = await fetch(url, {
    method,
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      "X-Authorization": `X-Chave-Api ${apiKey}`,
      "X-Ambiente": ambiente,
      ...options.headers,
    },
    body: options.body === undefined ? undefined : JSON.stringify(options.body),
    cache: "no-store",
  });

  const contentType = response.headers.get("content-type") ?? "";
  const payload = contentType.includes("application/json")
    ? await response.json()
    : await response.text();

  if (!response.ok) {
    throw new CplusError(
      `Erro na API C-Plus (${response.status})`,
      response.status,
      payload,
    );
  }

  return payload as T;
}
