"use client";

import { TiThMenu } from "react-icons/ti";

export const MENU_OPTIONS = [
  "Adicionar Produto",
  "Remover Produto",
  "Lista de Templates",
  "Salvar Página",
  "Gerar PDF",
] as const;

export type MenuOption = (typeof MENU_OPTIONS)[number];

type PaginaAcoesFooterProps = {
  onOpenMenu: () => void;
};

export function PaginaAcoesFooter({ onOpenMenu }: PaginaAcoesFooterProps) {
  return (
    <footer className="relative z-40 flex shrink-0 items-center justify-center border-t border-border/70 bg-background/80 px-4 py-5 backdrop-blur-md">
      <button
        type="button"
        aria-label="Abrir menu"
        onClick={onOpenMenu}
        className="flex size-14 items-center justify-center rounded-full border border-border-soft bg-surface text-accent shadow-[0_8px_28px_rgba(0,0,0,0.35),0_0_0_1px_rgba(114,191,68,0.08)] transition-all active:scale-95 active:bg-surface-hover"
      >
        <TiThMenu size={26} />
      </button>
    </footer>
  );
}
