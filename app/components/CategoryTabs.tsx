import { Plane, BedDouble, TrainFront, Building2, Plus } from "lucide-react";
import type { Category, CategoryOption } from "../types/support";

const icons = {
  flight: Plane,
  hotel: BedDouble,
  rail: TrainFront,
  other: Building2,
};

interface CategoryTabsProps {
  categories: CategoryOption[];
  category: Category;
  onChange: (category: Category) => void;
}

export default function CategoryTabs({
  categories,
  category,
  onChange,
}: CategoryTabsProps) {
  return (
    <div className="flex flex-col gap-3 lg:flex-row">
      <div className="grid flex-1 grid-cols-4 gap-1.5 sm:gap-3">
        {categories.map(({ value, label }) => {
          const Icon = icons[value];

          return (
            <button
              key={value}
              type="button"
              aria-pressed={category === value}
              onClick={() => onChange(value)}
              className={`flex items-center justify-center gap-1 rounded-xl px-1 py-3 text-xs font-semibold sm:gap-2 sm:text-base ${
                category === value
                  ? "bg-primary-gradient text-white shadow-sm"
                  : "bg-tab hover:bg-blue-100"
              }`}
            >
              <Icon className="size-4 shrink-0 sm:size-5" />
              {label}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        disabled
        className="flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-primary-gradient px-6 py-3 font-semibold text-white shadow-sm lg:w-auto"
      >
        <Plus className="size-5" />
        New Request
      </button>
    </div>
  );
}