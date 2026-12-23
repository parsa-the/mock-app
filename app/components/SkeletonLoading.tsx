export function RequestCardSkeleton({ count = 10 }: { count?: number }) {
  return (
    <div role="status" className="space-y-3">
      {Array.from({ length: count }, (_, index) => (
        <div
          key={index}
          aria-hidden="true"
          className="
            relative grid items-center gap-3
            motion-safe:animate-pulse rounded-xl
            border border-border bg-white
            py-4 pl-6 pr-3 shadow-sm

            grid-cols-[minmax(0,1fr)_auto_auto]
            [grid-template-areas:'ref_priority_status'_'service_service_action'_'date_user_user']

            lg:grid-cols-[1.2fr_1.6fr_1.2fr_0.8fr_0.8fr_1fr_auto]
            lg:[grid-template-areas:'ref_service_date_priority_user_status_action']
          "
        >
          <div className="absolute inset-y-3 left-2 w-1.5 rounded-full bg-slate-200" />

          {/* Reference */}
          <div className="space-y-2 [grid-area:ref]">
            <div className="h-3 w-4/5 rounded bg-slate-200" />
            <div className="h-3 w-3/5 rounded bg-slate-200" />
          </div>

          <div className="flex items-center gap-3 [grid-area:service]">
            <div className="size-10 shrink-0 rounded-full bg-slate-200" />

            <div className="flex-1 space-y-2">
              <div className="h-3 w-full rounded bg-slate-200" />
              <div className="h-3 w-2/3 rounded bg-slate-200" />
            </div>
          </div>

          {/* Date */}
          <div className="h-3 w-4/5 rounded bg-slate-200 [grid-area:date]" />

          {/* Priority */}
          <div className="h-6 w-16 rounded-full bg-slate-200 [grid-area:priority]" />

          {/* Assignee */}
          <div className="h-3 w-3/4 rounded bg-slate-200 [grid-area:user]" />

          {/* Status */}
          <div className="h-6 w-20 rounded-full bg-slate-200 [grid-area:status]" />

          {/* Action */}
          <div className="size-5 rounded bg-slate-200 [grid-area:action]" />
        </div>
      ))}
    </div>
  );
}