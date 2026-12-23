"use client";

import { useRequestDetails } from "../hooks/useSupport";
import Modal from "./Modal";

interface RequestDetailsProps {
  id: string;
  onClose: () => void;
}

export default function RequestDetails({
  id,
  onClose,
}: RequestDetailsProps) {
  const { data, isPending, isError } = useRequestDetails(id);

  return (
    <Modal title={`Request ${id}`} onClose={onClose}>
      {isPending && (
        <p className="py-8 text-center text-muted">
          Loading details...
        </p>
      )}

      {isError && (
        <p className="text-red-600">
          Unable to load request details.
        </p>
      )}

      {data && (
        <div className="grid gap-4 sm:grid-cols-2">
          {Object.entries(data).map(([key, value]) => (
            <div key={key} className="min-w-0">
              <p className="mb-1 text-sm capitalize text-muted">
                {key}
              </p>

              <pre className="whitespace-pre-wrap break-words text-sm">
                {typeof value === "object" && value !== null
                  ? JSON.stringify(value, null, 2)
                  : String(value ?? "—")}
              </pre>
            </div>
          ))}
        </div>
      )}
    </Modal>
  );
}