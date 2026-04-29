"use client";

import { useEffect, useRef } from "react";
import type { Accessory } from "@/lib/types";
import ProductDetail from "./ProductDetail";

interface Props {
  accessory: Accessory | null;
  onClose: () => void;
}

export default function ProductModal({ accessory, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (accessory) {
      dialog.showModal();
    } else {
      dialog.close();
    }
  }, [accessory]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => onClose();
    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, [onClose]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      onClick={handleBackdropClick}
      className="p-0 rounded-2xl bg-transparent max-w-xl w-full focus:outline-none"
      style={{
        border: "none",
        position: "fixed",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        margin: 0,
        maxHeight: "90vh",
        overflowY: "auto",
      }}
    >
      {accessory && (
        <div className="relative">
          <button
            onClick={onClose}
            className="absolute top-3 right-3 z-10 bg-white text-gray-500 hover:text-gray-900 rounded-full w-8 h-8 flex items-center justify-center shadow-md transition-colors"
            aria-label="Fechar"
          >
            ✕
          </button>
          <ProductDetail accessory={accessory} onClose={onClose} />
        </div>
      )}
    </dialog>
  );
}
