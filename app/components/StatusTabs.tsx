import {
  Mail,
  FolderOpen,
  RefreshCw,
  MessageSquare,
  CircleCheck,
} from "lucide-react";
import type { Status, StatusCounts } from "../types/support";

const tabs = [
  { value: "unread", label: "Unread", icon: Mail },
  { value: "open", label: "Open", icon: FolderOpen },
  { value: "in_process", label: "In Process", icon: RefreshCw },
  { value: "need_reply", label: "Need Reply", icon: MessageSquare },
  { value: "closed", label: "Closed", icon: CircleCheck },
] as const;

export type StatusTab = Status | "unread";

export default function StatusTabs({
  active,
  counts,
  onChange,
}: {
  active?: StatusTab;
  counts?: StatusCounts;
  onChange: (tab: StatusTab) => void;
}) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 lg:gap-3">
      {tabs.map(({ value, label, icon: Icon }) => (
        <button
          key={value}
          type="button"
          aria-pressed={active === value}
          onClick={() => onChange(value)}
          className={`flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-4 py-3 text-sm font-semibold lg:flex-1 ${active === value ? "bg-primary-gradient text-white shadow-sm" : "bg-tab hover:bg-blue-100"}`}
        >
          <Icon className="size-5" />
          {label} ({counts?.[value]?.toLocaleString("en-US") ?? "–"})
        </button>
      ))}
    </div>
  );
}
