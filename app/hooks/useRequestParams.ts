"use client";

import { useCallback } from "react";
import { useSearchParams } from "next/navigation";
import type { SupportRequestParams } from "../types/support";

const categories = ["flight", "hotel", "rail", "other"] as const;
const statuses = ["open", "in_process", "need_reply", "closed"] as const;
const priorities = ["low", "medium", "high"] as const;
const sortOptions = ["createdAt", "updatedAt", "priority", "reference"] as const;
const scenarios = ["slow", "empty", "error", "rate_limit"] as const;

export function useRequestParams() {
  const search = useSearchParams();

  const page = Number(search.get("page"));
  const pageSize = Number(search.get("pageSize"));
  const unread = search.get("unread");

  const params: SupportRequestParams = {
    category: categories.find(
      (item) => item === search.get("category")
    ) ?? "flight",

    status: statuses.find(
      (item) => item === search.get("status")
    ),

    priority: priorities.find(
      (item) => item === search.get("priority")
    ),

    unread: unread === "true" ? true :
            unread === "false" ? false : undefined,

    type: search.get("type") || undefined,
    reference: search.get("reference")?.trim() || undefined,
    fromDate: search.get("fromDate") || undefined,
    toDate: search.get("toDate") || undefined,

    page: Number.isSafeInteger(page) && page > 0 ? page : 1,
    pageSize: [10, 20, 50, 100].includes(pageSize) ? pageSize : 10,

    sortBy: sortOptions.find(
      (item) => item === search.get("sortBy")
    ) ?? "createdAt",

    sortDirection: search.get("sortDirection") === "asc" ? "asc" : "desc",

    scenario: scenarios.find(
      (item) => item === search.get("scenario")
    ),
  };

  const updateParams = useCallback((changes: Partial<SupportRequestParams>) => {
    const url = new URL(window.location.href);

    const newParams = { page: 1, ...changes };

    for (const [key, value] of Object.entries(newParams)) {
      if (value === undefined || value === "") {
        url.searchParams.delete(key);
      } else {
        url.searchParams.set(key, String(value));
      }
    }

    if (url.href !== window.location.href) {
      window.history.replaceState(null, "", url);
    }
  }, []);

  return { params, updateParams };
}