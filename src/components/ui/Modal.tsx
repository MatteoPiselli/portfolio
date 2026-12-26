"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { FiX } from "react-icons/fi";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";

interface ModalProps {
  title: string;
  /** Nom du bouton de fermeture pour les lecteurs d'écran. */
  closeLabel: string;
  onClose: () => void;
  children: ReactNode;
}

export default function Modal({ title, closeLabel, onClose, children }: ModalProps) {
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
        className="relative max-h-[95vh] w-full max-w-xl animate-fade-in overflow-y-auto rounded-2xl border border-line bg-card p-6 text-main shadow-overlay scrollbar-subtle md:max-h-[90vh] md:p-8"
      >
        <div className="mb-6 flex items-center justify-between gap-4">
          <h3 id={titleId} className="text-xl font-medium">
            {title}
          </h3>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="icon-button -mr-2"
          >
            <FiX aria-hidden size={18} />
          </button>
        </div>

        {children}
      </div>
    </div>
  );
}
