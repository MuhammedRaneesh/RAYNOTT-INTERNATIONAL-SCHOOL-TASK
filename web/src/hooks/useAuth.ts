"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getSession, loginWithEmail, logoutSession } from "@/lib/auth-api";
import type { LoginCredentials } from "@/types/auth.types";

export const AUTH_QUERY_KEY = ["auth", "session"] as const;

export function useSessionQuery() {
  return useQuery({
    queryKey: AUTH_QUERY_KEY,
    queryFn: getSession,
    retry: false,
    staleTime: 60 * 1000,
  });
}

export function useLoginMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (credentials: LoginCredentials) => loginWithEmail(credentials),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: AUTH_QUERY_KEY });
    },
  });
}

export function useLogoutMutation(options?: { clearCache?: boolean }) {
  const queryClient = useQueryClient();
  const clearCache = options?.clearCache ?? true;

  return useMutation({
    mutationFn: logoutSession,
    onMutate: async () => {
      await queryClient.cancelQueries({ queryKey: AUTH_QUERY_KEY });
    },
    onSuccess: () => {
      if (clearCache) {
        queryClient.setQueryData(AUTH_QUERY_KEY, null);
      }
    },
  });
}
