"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getMetadata, getRequestById, getRequests } from "../lib/api";
import type { SupportRequestParams } from "../types/support";

export function useMetadata() {
  return useQuery({
    queryKey: ["support", "metadata"],
    queryFn: ({ signal }) => getMetadata(signal),
    staleTime: 30 * 60 * 1000,
  });
}

export function useRequests(params: SupportRequestParams) {
  return useQuery({
    queryKey: ["support", "requests", params],
    queryFn: ({ signal }) => getRequests(params, signal),
    placeholderData: keepPreviousData,
  });
}

export function useRequestDetails(id: string) {
  return useQuery({
    queryKey: ["support", "details", id],
    queryFn: ({ signal }) => getRequestById(id, signal),
  });
}
