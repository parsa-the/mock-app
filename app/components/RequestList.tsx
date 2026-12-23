import { ArrowDown, ArrowUp, List, Inbox } from "lucide-react";
import axios from "axios";

import type { SupportRequestParams } from "../types/support";
import type { useRequests } from "../hooks/useSupport";

import RequestCard from "./RequestCard";
import Pagination from "./Pagination";
import { RequestCardSkeleton } from "./SkeletonLoading";

interface RequestListProps {
  params: SupportRequestParams;
  query: ReturnType<typeof useRequests>;
  onChange: (changes: Partial<SupportRequestParams>) => void;
  onView: (id: string) => void;
}

export default function RequestList({
  params,
  query,
  onChange,
  onView,
}: RequestListProps) {
  const {
    data,
    isPending,
    isError,
    error,
    isFetching,
    isPlaceholderData,
    refetch,
  } = query;

  const rateLimited =
    axios.isAxiosError(error) && error.response?.status === 429;

  function changeSortDirection() {
    onChange({
      sortDirection: params.sortDirection === "desc" ? "asc" : "desc",
    });
  }

  return (
    <section className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-lg font-bold sm:text-xl">
          <List className="hidden size-5 sm:block" />
          Support Requests
          {data && !isPlaceholderData && !isError && (
            <span>({data.pagination.totalItems})</span>
          )}
        </h2>

        <div className="flex items-center gap-2">
          <label className="flex items-center gap-2 text-sm">
            Sort:

            <select
              className="rounded-lg border border-border bg-white px-3 py-2"
              value={params.sortBy}
              onChange={(e) =>
                onChange({
                  sortBy: e.target.value as SupportRequestParams["sortBy"],
                })
              }
            >
              <option value="createdAt">Creation Date</option>
              <option value="updatedAt">Last Updated</option>
              <option value="priority">Priority</option>
              <option value="reference">Reference</option>
            </select>
          </label>

          <button
            type="button"
            title="Reverse sort order"
            onClick={changeSortDirection}
            className="rounded-lg border border-border bg-white p-2 hover:bg-accent"
          >
            {params.sortDirection === "desc" ? (
              <ArrowDown className="size-4" />
            ) : (
              <ArrowUp className="size-4" />
            )}
          </button>
        </div>
      </div>

      {isFetching && !isPending && (
        <p className="text-xs text-muted">Updating requests...</p>
      )}

      {isPending && <RequestCardSkeleton />}

      {isError && (
        <div className="rounded-xl border border-border bg-white p-8 text-center">
          <h3 className="font-semibold">
            {rateLimited
              ? "Too many requests"
              : "Unable to load requesSkeletonLoadingts"}
          </h3>

          <p className="mt-1 text-sm text-muted">
            Please try again later.
          </p>

          {!rateLimited && (
            <button
              onClick={() => refetch()}
              disabled={isFetching}
              className="mt-4 rounded-lg bg-primary-gradient px-4 py-2 text-white disabled:opacity-50"
            >
              Try Again
            </button>
          )}
        </div>
      )}

      {data && !isError && (
        <>
          {data.items.length === 0 ? (
            <div className="rounded-xl border border-border bg-white p-10 text-center">
              <Inbox className="mx-auto mb-3 size-8 text-primary" />

              <h3 className="font-semibold">No requests found</h3>

              <p className="mt-1 text-sm text-muted">
                Try changing your filters.
              </p>
            </div>
          ) : (
            <div
              className={`space-y-1.5 ${
                isPlaceholderData ? "opacity-50" : ""
              }`}
            >
              {data.items.map((request) => (
                <RequestCard
                  key={request.id}
                  request={request}
                  disabled={isPlaceholderData}
                  onView={() => onView(request.id)}
                />
              ))}
            </div>
          )}

          <Pagination
            pagination={data.pagination}
            disabled={isPlaceholderData}
            onPageChange={(page) => onChange({ page })}
            onPageSizeChange={(pageSize) => onChange({ pageSize })}
          />
        </>
      )}
    </section>
  );
}