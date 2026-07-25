import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="relative flex flex-1 flex-col items-center justify-center overflow-hidden px-6 py-10">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(114,191,68,0.12),transparent_45%)]"
      />

      <div className="relative z-10 flex w-full max-w-sm flex-col items-center gap-10">
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="rounded-2xl border border-border-soft bg-navy/80 p-3 shadow-[0_12px_40px_rgba(0,0,0,0.35)]">
            <Image
              src="/logo-ajustada.JPG"
              alt="EcoClean"
              width={220}
              height={80}
              unoptimized
              priority
              className="h-12 w-auto object-contain"
            />
          </div>
          <p className="max-w-[16rem] text-sm leading-relaxed text-muted">
            Crie e organize páginas de etiquetas com visual profissional.
          </p>
        </div>

        <div className="flex w-full flex-col gap-3">
          <Link
            href="/novas-etiquetas"
            className="flex h-14 w-full items-center justify-center rounded-2xl bg-accent text-base font-semibold text-accent-foreground shadow-[0_10px_30px_rgba(114,191,68,0.25)] transition-all active:scale-[0.98]"
          >
            Gerar Página
          </Link>

          <button
            type="button"
            className="h-14 w-full rounded-2xl border border-border bg-surface/80 text-base font-semibold text-foreground backdrop-blur-sm transition-all active:scale-[0.98] active:bg-surface-hover"
          >
            Buscar Página
          </button>
        </div>
      </div>
    </main>
  );
}
