"use client";

import { Suspense, useEffect, useState } from "react";
import Header from "./components/Header";
import CategoryTabs from "./components/CategoryTabs";
import Filters from "./components/Filters";
import StatusTabs, { type StatusTab } from "./components/StatusTabs";
import RequestList from "./components/RequestList";
import RequestDetails from "./components/RequestDetails";
import { useMetadata, useRequests } from "./hooks/useSupport";
import { useRequestParams } from "./hooks/useRequestParams";

function SupportCenter() {
  const { params, updateParams } = useRequestParams();
  const [reference, setReference] = useState(params.reference ?? "");
  const [selectedRequest, setSelectedRequest] = useState<string | null>(null);

  const metadataQuery = useMetadata();
  const metadata = metadataQuery.data;
  const requests = useRequests(params);
  const selectedCategory = metadata?.categories.find(
    (item) => item.value === params.category,
  );
  const activeStatus = params.unread ? "unread" : params.status;
  const counts =
    requests.isPlaceholderData || requests.isError
      ? undefined
      : requests.data?.statusCounts;

  useEffect(() => {
    const value = reference.trim() || undefined;
    if (value === params.reference) return;

    const timer = setTimeout(() => updateParams({ reference: value }), 400);
    return () => clearTimeout(timer);
  }, [reference, params.reference, updateParams]);

  function changeStatus(tab: StatusTab) {
    const active = activeStatus === tab;
    updateParams({
      unread: !active && tab === "unread" ? true : undefined,
      status: !active && tab !== "unread" ? tab : undefined,
    });
  }

  return (
    <>
      <Header reference={reference} onReferenceChange={setReference} />

      <main className="mx-auto max-w-[1600px] space-y-4 p-3 sm:p-4 lg:space-y-5 lg:p-6">
        {metadataQuery.isError && (
          <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">
            Unable to load filter options.{" "}
            <button
              type="button"
              className="font-semibold underline"
              onClick={() => metadataQuery.refetch()}
            >
              Try again
            </button>
          </div>
        )}

        <CategoryTabs
          categories={metadata?.categories ?? []}
          category={params.category}
          onChange={(category) => updateParams({ category, type: undefined })}
        />

        <Filters
          key={params.category}
          values={params}
          reference={reference}
          priorities={metadata?.priorities ?? []}
          types={selectedCategory?.types ?? []}
          onReferenceChange={setReference}
          onSearch={updateParams}
        />

        <StatusTabs
          active={activeStatus}
          counts={counts}
          onChange={changeStatus}
        />

        <RequestList
          params={params}
          query={requests}
          onChange={updateParams}
          onView={setSelectedRequest}
        />
      </main>

      {selectedRequest && (
        <RequestDetails
          id={selectedRequest}
          onClose={() => setSelectedRequest(null)}
        />
      )}
    </>
  );
}

export default function Home() {
  return (
    <Suspense
      fallback={<p className="p-6 text-muted">Loading Support Center...</p>}
    >
      <SupportCenter />
    </Suspense>
  );
}
