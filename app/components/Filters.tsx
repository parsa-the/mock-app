"use client";

import { useState } from "react";
import {
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
  Search,
  RotateCcw,
} from "lucide-react";

import type { FilterOption, FilterValues, Priority } from "../types/support";

interface FiltersProps {
  values: FilterValues;
  reference: string;
  priorities: FilterOption<Priority>[];
  types: FilterOption[];
  onReferenceChange: (value: string) => void;
  onSearch: (filters: FilterValues) => void;
}

export default function Filters({
  values,
  reference,
  priorities,
  types,
  onReferenceChange,
  onSearch,
}: FiltersProps) {
  const [expanded, setExpanded] = useState(true);
  const [fromDate, setFromDate] = useState(values.fromDate ?? "");
  const [toDate, setToDate] = useState(values.toDate ?? "");
  const [priority, setPriority] = useState<Priority | "">(
    values.priority ?? "",
  );
  const [type, setType] = useState(values.type ?? "");

  function handleSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    onSearch({
      fromDate: fromDate || undefined,
      toDate: toDate || undefined,
      priority: priority || undefined,
      type: type || undefined,
      reference: reference.trim() || undefined,
    });
  }

  function reset() {
    setFromDate("");
    setToDate("");
    setPriority("");
    setType("");
    onReferenceChange("");

    onSearch({
      fromDate: undefined,
      toDate: undefined,
      priority: undefined,
      type: undefined,
      reference: undefined,
    });
  }

  return (
    <section className="overflow-hidden rounded-xl border border-border fot-black text-2xl bg-white shadow-sm">
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        aria-expanded={expanded}
        className="flex w-full items-center justify-between bg-tab px-4 py-3 font-semibold"
      >
        <span className="flex items-center gap-2">
          <SlidersHorizontal className="size-5" />
          Filters
        </span>

        {expanded ? (
          <ChevronUp className="size-5" />
        ) : (
          <ChevronDown className="size-5" />
        )}
      </button>

      {expanded && (
        <form
          onSubmit={handleSearch}
          className="grid grid-cols-2 gap-3 p-3 lg:grid-cols-4 lg:gap-4 lg:p-4"
        >
          <div className="col-span-2 min-w-0">
            <p className="mb-1.5 text-sm font-semibold">Creation Date</p>

            <div className="grid grid-cols-2 gap-2">
              <label className="min-w-0">
                <span className="sr-only">From date</span>
                <input
                  type="date"
                  value={fromDate}
                  max={toDate || undefined}
                  onChange={(e) => setFromDate(e.target.value)}
                  className="w-full min-w-0 rounded-lg border border-border bg-white px-3 py-2 text-sm"
                />
              </label>

              <label className="min-w-0">
                <span className="sr-only">To date</span>
                <input
                  type="date"
                  value={toDate}
                  min={fromDate || undefined}
                  onChange={(e) => setToDate(e.target.value)}
                  className="w-full min-w-0 rounded-lg border border-border bg-white px-3 py-2 text-sm"
                />
              </label>
            </div>
          </div>

          <label className="col-span-2 min-w-0">
            <span className="mb-1.5 block text-sm font-semibold">
              Reference (SR / PO)
            </span>

            <input
              type="search"
              placeholder="Enter Reference / PO Number(e.g. SR00008165, PO13608165)"
              value={reference}
              onChange={(e) => onReferenceChange(e.target.value)}
              className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm"
            />
          </label>

          <label className="min-w-0">
            <span className="mb-1.5 block text-sm font-semibold">Priority</span>

            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as Priority | "")}
              className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm"
            >
              <option value="">All Priorities</option>

              {priorities.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>

          <label className="min-w-0">
            <span className="mb-1.5 block text-sm font-semibold">Type</span>

            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm"
            >
              <option value="">All Types</option>

              {types.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>
          <div className="col-span-2 flex items-center justify-end gap-2 self-end">
            <button
              type="submit"
              className="flex items-center justify-center gap-2 rounded-lg bg-primary-gradient px-20 py-2 text-sm font-semibold text-white"
            >
              <Search className="size-4" />
              Search
            </button>

            <button
              type="button"
              onClick={reset}
              className="flex items-center justify-center gap-2 rounded-lg border border-border bg-white px-20 py-2 text-sm font-medium"
            >
              <RotateCcw className="size-4" />
              Reset
            </button>
          </div>
        </form>
      )}
    </section>
  );
}
