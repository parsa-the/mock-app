export type Category = "flight" | "hotel" | "rail" | "other";
export type Status = "open" | "in_process" | "need_reply" | "closed";
export type Priority = "low" | "medium" | "high";
export type SortBy = "createdAt" | "updatedAt" | "priority" | "reference";
export type Scenario = "slow" | "empty" | "error" | "rate_limit";

export interface SupportRequestParams {
  category: Category;
  status?: Status;
  unread?: boolean;
  priority?: Priority;
  type?: string;
  reference?: string;
  fromDate?: string;
  toDate?: string;
  page: number;
  pageSize: number;
  sortBy: SortBy;
  sortDirection: "asc" | "desc";
  scenario?: Scenario;
}

export type FilterValues = Pick<SupportRequestParams, "fromDate" | "toDate" | "reference" | "priority" | "type">;

export interface FilterOption<T = string> {
  value: T;
  label: string;
}

export interface CategoryOption extends FilterOption<Category> {
  types: FilterOption[];
}

export interface SupportMetadata {
  categories: CategoryOption[];
  statuses: FilterOption<Status>[];
  priorities: FilterOption<Priority>[];
  recordCount: number;
  dateRange: { from: string; to: string };
  maxPageSize: number;
  timeZone: string;
  createPersists: boolean;
  scenarios: string[];
}

export interface SupportRequest {
  id: string;
  reference: string;
  poNumber?: string | null;
  category: Category;
  type: string;
  title: string;
  subtitle?: string | null;
  priority: Priority;
  status: Status;
  isUnread: boolean;
  createdAt: string;
  updatedAt: string;
  assignee?: { id: string; displayName: string } | null;
  requester?: { id: string; displayName: string; agencyName: string } | null;
  messageCount: number;
  attachmentCount: number;
  booking?: Record<string, unknown> | null;
}

export interface Pagination {
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export type StatusCounts = Record<Status | "all" | "unread", number>;

export interface SupportRequestsResponse {
  items: SupportRequest[];
  pagination: Pagination;
  statusCounts: StatusCounts;
}
