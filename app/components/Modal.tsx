"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";

export default function Modal({
  title,
  children,
  onClose,
}: {
  title: string;
  children: React.ReactNode;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      aria-labelledby="modal-title"
      className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-2xl bg-white p-5 text-foreground shadow-xl backdrop:bg-black/40 sm:p-6"
    >
      <header className="mb-5 flex items-center justify-between gap-3 border-b border-border pb-3">
        <h2 id="modal-title" className="text-xl font-bold">
          {title}
        </h2>
        <button
          type="button"
          onClick={() => dialog.current?.close()}
          className="rounded-lg p-2 hover:bg-background"
          title="Close"
        >
          <X className="size-5" />
          <span className="sr-only">Close</span>
        </button>
      </header>
      {children}
    </dialog>
  );
}
