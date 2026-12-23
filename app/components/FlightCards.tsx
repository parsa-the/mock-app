import {
  Plane,
  BedDouble,
  TrainFront,
  LayoutGrid,
  CalendarDays,
  UserRound,
  Flag,
  Eye,
  ChevronRight,
} from "lucide-react";

import type { Category, Priority, Status } from "@/app/types/support";

interface FlightCardProps {
  reference: string;
  poNumber?: string;
  category: Category;
  title: string;
  description?: string;
  createdAt: string;
  priority: Priority;
  status: Status;
  assignee?: string;
  onView: () => void;
}

const categoryIcons = {
  flight: Plane,
  hotel: BedDouble,
  rail: TrainFront,
  other: LayoutGrid,
};

const priorityStyles = {
  high: "bg-red-100 text-red-700",
  medium: "bg-amber-100 text-amber-700",
  low: "bg-green-100 text-green-700",
};

const statusStyles = {
  open: "bg-blue-100 text-blue-700",
  in_process: "bg-green-100 text-green-700",
  need_reply: "bg-amber-100 text-amber-700",
  closed: "bg-slate-100 text-slate-700",
};

const statusLabels = {
  open: "Open",
  in_process: "In Process",
  need_reply: "Need Reply",
  closed: "Closed",
};

const statusIndicators = {
  open: "bg-blue-500",
  in_process: "bg-green-500",
  need_reply: "bg-amber-400",
  closed: "bg-slate-400",
};

export default function RequestCard({
  reference,
  poNumber,
  category,
  title,
  description,
  createdAt,
  priority,
  status,
  assignee,
  onView,
}: FlightCardProps) {
  const Icon = categoryIcons[category];

  return (
    <article
      className="
        relative grid items-center gap-x-3 gap-y-3
        rounded-xl border border-border bg-white
        py-4 pl-6 pr-3 shadow-sm

        grid-cols-[minmax(0,1fr)_auto_auto]
        [grid-template-areas:'ref_priority_status'_'service_service_action'_'date_user_user']

        lg:grid-cols-[1.2fr_1.6fr_1.2fr_0.8fr_0.8fr_1fr_auto]
        lg:[grid-template-areas:'ref_service_date_priority_user_status_action']
      "
    >
      {/* Status indicator */}
      <span
        aria-hidden="true"
        className={`absolute inset-y-3 left-2 w-1.5 rounded-full ${statusIndicators[status]}`}
      />

      {/* Reference */}
      <div className="min-w-0 [grid-area:ref]">
        <p className="break-all text-sm font-semibold text-primary">
          Ref: {reference}
        </p>

        {poNumber && (
          <p className="break-all text-xs text-muted">PO: {poNumber}</p>
        )}
      </div>

      {/* Service */}
      <div className="flex min-w-0 items-center gap-3 [grid-area:service]">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent text-primary">
          <Icon className="size-5" />
        </div>

        <div className="min-w-0">
          <p className="text-sm font-semibold">{title}</p>

          <p className="text-xs text-muted">{description}</p>
        </div>
      </div>

      {/* Creation date */}
      <div className="flex items-center gap-2 text-xs text-muted [grid-area:date]">
        <CalendarDays className="size-4 shrink-0" />
        <span>{createdAt}</span>
      </div>

      {/* Priority */}
      <div className="[grid-area:priority]">
        <span
          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium capitalize ${priorityStyles[priority]}`}
        >
          <Flag className="size-3" />
          {priority}
        </span>
      </div>

      {/* Assignee */}
      <div className="flex items-center justify-end gap-2 text-xs [grid-area:user] lg:justify-start">
        <UserRound className="size-4 shrink-0 text-muted" />
        <span>{assignee || "Unassigned"}</span>
      </div>

      {/* Status */}
      <div className="[grid-area:status]">
        <span
          className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[status]}`}
        >
          {statusLabels[status]}
        </span>
      </div>

      {/* View details */}
      <button
        type="button"
        onClick={onView}
        aria-label={`View request ${reference}`}
        className="rounded-lg p-2 text-primary transition-colors hover:bg-accent [grid-area:action]"
      >
        <Eye className="hidden size-5 lg:block" />
        <ChevronRight className="size-5 lg:hidden" />
      </button>
    </article>
  );
}
