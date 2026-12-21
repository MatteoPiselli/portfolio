"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { FaTimes } from "react-icons/fa";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";

interface ModalProps {
  title: string;
  onClose: () => void;
  children: ReactNode;
}

export default function Modal({ title, onClose, children }: ModalProps) {
  const titleId = useId();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useLockBodyScroll();

  useEffect(() => {
    closeButtonRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-scrim/70 p-4"
      onClick={(event) => event.target === event.currentTarget && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative max-h-[95vh] w-full max-w-lg animate-fade-in overflow-y-auto rounded-2xl bg-card p-4 text-main shadow-2xl scrollbar-subtle md:max-h-[90vh] md:p-8"
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Fermer"
          className="absolute top-3 right-3 z-10 text-secondary transition hover:text-main md:top-4 md:right-4"
        >
          <FaTimes aria-hidden size={20} />
        </button>

        <h3 id={titleId} className="mb-3 pr-8 text-xl font-bold md:mb-4 md:text-2xl">
          {title}
        </h3>

        {children}
      </div>
    </div>
  );
}
