import { QueryClient, isServer } from "@tanstack/react-query";

function makeQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: { staleTime: 60 * 1000 },
    },
  });
}

let browserQueryClient: QueryClient | undefined;

export function getQueryClient() {
  if (isServer) {
    // Always create a new client for each server request (avoid shared cache across users)
    return makeQueryClient();
  }
  // Reuse the same client on the browser
  if (!browserQueryClient) browserQueryClient = makeQueryClient();
  return browserQueryClient;
}
