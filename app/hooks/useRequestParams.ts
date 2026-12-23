"use client";

import { useCallback } from "react";
import { useSearchParams } from "next/navigation";
import type { SupportRequestParams } from "../types/support";

function option<T extends string>(
  value: string | null,
  options: readonly T[],
): T | undefined {
  return options.find((item) => item === value);
}

function readParams(search: URLSearchParams): SupportRequestParams {
  const page = Number(search.get("page"));
  const pageSize = Number(search.get("pageSize"));
  const unread = search.get("unread");
  return {
    category:
      option(search.get("category"), ["flight", "hotel", "rail", "other"]) ??
      "flight",
    status: option(search.get("status"), [
      "open",
      "in_process",
      "need_reply",
      "closed",
    ]),
    unread: unread === "true" ? true : unread === "false" ? false : undefined,
    priority: option(search.get("priority"), ["low", "medium", "high"]),
    type: search.get("type")?.trim() || undefined,
    reference: search.get("reference")?.trim() || undefined,
    fromDate: search.get("fromDate") || undefined,
    toDate: search.get("toDate") || undefined,
    page: Number.isSafeInteger(page) && page > 0 ? page : 1,
    pageSize: [10, 20, 50, 100].includes(pageSize) ? pageSize : 10,
    sortBy:
      option(search.get("sortBy"), [
        "createdAt",
        "updatedAt",
        "priority",
        "reference",
      ]) ?? "createdAt",
    sortDirection: search.get("sortDirection") === "asc" ? "asc" : "desc",
    scenario: option(search.get("scenario"), [
      "slow",
      "empty",
      "error",
      "rate_limit",
    ]),
  };
}

export function useRequestParams() {
  const search = useSearchParams();
  const params = readParams(new URLSearchParams(search.toString()));

  const updateParams = useCallback((changes: Partial<SupportRequestParams>) => {
    const current = new URLSearchParams(window.location.search);
    const next = { ...readParams(current), page: 1, ...changes };
    const query = new URLSearchParams();
    for (const [key, value] of Object.entries(next)) {
      if (value !== undefined && value !== "") query.set(key, String(value));
    }
    const url = `${window.location.pathname}?${query}${window.location.hash}`;
    if (
      url !==
      `${window.location.pathname}${window.location.search}${window.location.hash}`
    ) {
      window.history.replaceState(null, "", url);
    }
  }, []);

  return { params, updateParams };
}
