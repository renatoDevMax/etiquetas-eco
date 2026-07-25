"use client";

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
    <footer className="flex shrink-0 items-center justify-center border-t border-border bg-background px-4 py-5">
      <button
        type="button"
        onClick={onOpenMenu}
        className="flex h-14 w-full max-w-sm items-center justify-center rounded-xl border border-border bg-surface text-base font-semibold text-foreground active:scale-[0.98] active:bg-surface-hover"
      >
        Menu
      </button>
    </footer>
  );
}
