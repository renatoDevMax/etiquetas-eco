import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6">
      <div className="flex w-full max-w-sm flex-col gap-4">
        <Link
          href="/novas-etiquetas"
          className="flex h-14 w-full items-center justify-center rounded-xl bg-accent text-base font-semibold text-accent-foreground transition-colors active:scale-[0.98] active:bg-accent/90"
        >
          Gerar Página
        </Link>

        <button
          type="button"
          className="h-14 w-full rounded-xl border border-border bg-surface text-base font-semibold text-foreground transition-colors active:scale-[0.98] active:bg-surface-hover"
        >
          Buscar Página
        </button>
      </div>
    </main>
  );
}
