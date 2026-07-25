"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { MENU_OPTIONS, MenuOption } from "@/components/pagina-acoes-footer";

const ANIMATION_MS = 320;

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
  const [rendered, setRendered] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (open) {
      setRendered(true);
      const frame = window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => setVisible(true));
      });
      return () => window.cancelAnimationFrame(frame);
    }

    setVisible(false);
    const timeout = window.setTimeout(() => setRendered(false), ANIMATION_MS);
    return () => window.clearTimeout(timeout);
  }, [open]);

  useEffect(() => {
    if (!rendered) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [rendered]);

  if (!mounted || !rendered) return null;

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
        alignItems: "flex-end",
        justifyContent: "center",
        padding: "24px 16px calc(24px + env(safe-area-inset-bottom))",
        boxSizing: "border-box",
        backgroundColor: visible ? "rgba(0, 0, 0, 0.72)" : "rgba(0, 0, 0, 0)",
        transition: `background-color ${ANIMATION_MS}ms ease`,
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
          maxWidth: 420,
          borderRadius: 24,
          border: "1px solid rgba(114, 191, 68, 0.22)",
          background:
            "linear-gradient(180deg, #1a2438 0%, #121826 55%, #0e1524 100%)",
          padding: 14,
          boxSizing: "border-box",
          boxShadow:
            "0 -8px 40px rgba(0,0,0,0.45), 0 0 0 1px rgba(255,255,255,0.03)",
          animation: `${visible ? "menu-sheet-in" : "menu-sheet-out"} ${ANIMATION_MS}ms cubic-bezier(0.22, 1, 0.36, 1) both`,
        }}
      >
        <div
          aria-hidden
          style={{
            width: 42,
            height: 4,
            borderRadius: 999,
            background: "rgba(255,255,255,0.18)",
            margin: "2px auto 14px",
          }}
        />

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
                height: 54,
                width: "100%",
                borderRadius: 14,
                border: "1px solid rgba(42, 54, 80, 0.95)",
                background:
                  "linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.01))",
                color: "#f3f5f8",
                fontSize: 15,
                fontWeight: 600,
                letterSpacing: "0.01em",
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
