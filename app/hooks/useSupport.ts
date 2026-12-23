"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getMetadata, getRequestById, getRequests } from "../lib/api";
import type { SupportRequestParams } from "../types/support";

export function useMetadata() {
  return useQuery({
    queryKey: ["metadata"],
    queryFn: getMetadata,
  });
}

export function useRequests(params: SupportRequestParams) {
  return useQuery({
    queryKey: ["requests", params],
    queryFn: () => getRequests(params),
    placeholderData: keepPreviousData,
  });
}

export function useRequestDetails(id: string) {
  return useQuery({
    queryKey: ["details", id],
    queryFn: () => getRequestById(id),
  });
}