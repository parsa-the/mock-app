import {
  Plane,
  BedDouble,
  TrainFront,
  Building2,
  CalendarDays,
  UserRound,
  Flag,
  Eye,
  ChevronRight,
} from "lucide-react";

import type { SupportRequest } from "../types/support";
import { formatDate } from "../lib/utils";

const icons = {
  flight: Plane,
  hotel: BedDouble,
  rail: TrainFront,
  other: Building2,
};

const priorityStyles = {
  high: "bg-red-100 text-red-800",
  medium: "bg-amber-100 text-amber-800",
  low: "bg-green-100 text-green-800",
};

const statusStyles = {
  open: "bg-blue-100 text-blue-800",
  in_process: "bg-green-100 text-green-800",
  need_reply: "bg-blue-100 text-blue-800",
  closed: "bg-slate-100 text-slate-700",
};

const statusLabels = {
  open: "Open",
  in_process: "In Process",
  need_reply: "Need Reply",
  closed: "Closed",
};

const indicators = {
  open: "bg-blue-500",
  in_process: "bg-green-500",
  need_reply: "bg-amber-400",
  closed: "bg-slate-400",
};

interface RequestCardProps {
  request: SupportRequest;
  onView: () => void;
  disabled?: boolean;
}

export default function RequestCard({
  request,
  onView,
  disabled,
}: RequestCardProps) {
  const Icon = icons[request.category];

  return (
    <article className="relative grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-3 rounded-xl border border-border bg-white py-3 pl-5 pr-3 shadow-sm lg:grid-cols-[1.25fr_1.7fr_1.3fr_0.85fr_0.9fr_0.95fr_auto]">

      {/* Status indicator */}
      <span
        className={`absolute inset-y-2 left-2 w-1.5 rounded-full ${indicators[request.status]}`}
      />

      {/* Reference */}
      <div className="order-1 min-w-0 lg:order-none">
        <p className="break-words text-sm font-bold text-primary">
          Ref: {request.reference}
        </p>

        <p className="text-xs text-muted">
          PO: {request.poNumber || "—"}
        </p>
      </div>

      {/* Service */}
      <div className="order-4 col-span-2 flex min-w-0 items-center gap-2 lg:order-none lg:col-span-1">
        <Icon className="size-6 shrink-0 text-primary" />

        <div>
          <p className="text-sm font-bold">
            {request.title}
          </p>

          <p className="text-xs text-muted">
            {request.subtitle}
          </p>
        </div>
      </div>

      {/* Date */}
      <div className="order-6 flex items-center gap-2 text-xs lg:order-none">
        <CalendarDays className="size-4 shrink-0" />
        {formatDate(request.createdAt)}
      </div>

      {/* Priority */}
      <div className="order-2 lg:order-none">
        <span
          className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-semibold capitalize ${priorityStyles[request.priority]}`}
        >
          <Flag className="size-3" />
          {request.priority}
        </span>
      </div>

      {/* Assignee */}
      <div className="order-7 col-span-2 flex items-center justify-end gap-2 text-xs lg:order-none lg:col-span-1 lg:justify-start">
        <UserRound className="size-4 shrink-0" />
        {request.assignee?.displayName || "Unassigned"}
      </div>

      {/* Status */}
      <div className="order-3 lg:order-none">
        <span
          className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${statusStyles[request.status]}`}
        >
          {statusLabels[request.status]}
        </span>
      </div>

      {/* View request */}
      <button
        type="button"
        title={`View ${request.reference}`}
        onClick={onView}
        disabled={disabled}
        className="order-5 justify-self-end rounded-lg p-2 text-primary hover:bg-accent disabled:opacity-50 lg:order-none"
      >
        <Eye className="hidden size-5 lg:block" />
        <ChevronRight className="size-5 lg:hidden" />
      </button>
    </article>
  );
}
