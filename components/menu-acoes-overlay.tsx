"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { MENU_OPTIONS, MenuOption } from "@/components/pagina-acoes-footer";

type MenuAcoesOverlayProps = {
  open: boolean;
  onClose: () => void;
  onSelectOption: (option: MenuOption) => void;
};

export function MenuAcoesOverlay({
  open,
  onClose,
  onSelectOption,
}: MenuAcoesOverlayProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  if (!mounted || !open) return null;

  return createPortal(
    <div
      role="presentation"
      onClick={onClose}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        width: "100%",
        minHeight: "100vh",
        height: "100dvh",
        zIndex: 2147483647,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
        boxSizing: "border-box",
        backgroundColor: "rgba(0, 0, 0, 0.75)",
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Ações da página"
        onClick={(event) => event.stopPropagation()}
        style={{
          position: "relative",
          width: "100%",
          maxWidth: 384,
          borderRadius: 16,
          border: "1px solid #2a3140",
          backgroundColor: "#151920",
          padding: 12,
          boxSizing: "border-box",
          boxShadow: "0 20px 50px rgba(0,0,0,0.55)",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {MENU_OPTIONS.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => {
                onSelectOption(option);
                onClose();
              }}
              style={{
                height: 56,
                width: "100%",
                borderRadius: 12,
                border: "1px solid #2a3140",
                backgroundColor: "#0b0d10",
                color: "#f3f4f6",
                fontSize: 16,
                fontWeight: 600,
              }}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
    </div>,
    document.body,
  );
}
