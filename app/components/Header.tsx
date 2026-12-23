import { Bell, Headset, Search, UserRound } from "lucide-react";

interface HeaderProps {
  reference: string;
  onReferenceChange: (value: string) => void;
}

export default function Header({
  reference,
  onReferenceChange,
}: HeaderProps) {
  return (
    <header className="border-b border-border bg-white">
      <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-4 py-3 lg:px-6">
        <div className="flex items-center gap-3">
          <Headset className="size-8 shrink-0 text-primary sm:size-10" />

          <div>
            <h1 className="text-lg font-bold sm:text-2xl">
              Support Center
            </h1>

            <p className="hidden text-sm text-muted sm:block">
              Manage and track all your support requests
            </p>
          </div>
        </div>

        <div className="hidden w-full max-w-sm items-center gap-2 rounded-lg border border-border bg-background px-3 py-2 focus-within:border-primary lg:flex">
          <Search className="size-5 shrink-0 text-muted" />

          <input
            type="search"
            value={reference}
            onChange={(e) => onReferenceChange(e.target.value)}
            placeholder="Search reference or PO number..."
            aria-label="Search reference or PO number"
            className="w-full bg-transparent text-sm outline-none"
          />
        </div>

        <div className="flex shrink-0 items-center gap-3 sm:gap-5">
          <Bell className="size-5" />

          <div className="flex items-center gap-2">
            <div className="flex size-9 items-center justify-center rounded-full bg-tab text-primary">
              <UserRound className="size-5" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}