const urlBase = import.meta.env.VITE_REACT_APP_API_URL;

export enum HttpMethod {
  POST = "POST",
  GET = "GET",
  PUT = "PUT",
  DELETE = "DELETE",
}

const request = async <TResponse>(
  url: string,
  method: HttpMethod,
  accessToken: string,
  data?: unknown,
  signal?: AbortSignal,
): Promise<TResponse> => {
  const headers = new Headers({ "Content-Type": "application/json" });
  headers.append("spotify-token", accessToken);

  const response = await fetch(urlBase + url, {
    method,
    headers,
    body: JSON.stringify(data),
    signal,
  });

  if (!response.ok) {
    throw new Error(`Request failed (${response.status})`);
  }

  return (await response.json()) as TResponse;
};

export default request;
