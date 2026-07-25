"use client";

import Image from "next/image";

type CatalogoLoadingScreenProps = {
  status: "idle" | "loading" | "ready" | "error";
  erro?: string | null;
  onRetry?: () => void;
};

export function CatalogoLoadingScreen({
  status,
  erro,
  onRetry,
}: CatalogoLoadingScreenProps) {
  const isError = status === "error";

  return (
    <div className="relative flex h-dvh w-full flex-col items-center justify-center overflow-hidden px-6">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(114,191,68,0.14),transparent_42%),radial-gradient(circle_at_bottom,rgba(21,43,82,0.55),transparent_50%)]"
      />

      <div className="relative z-10 flex w-full max-w-sm flex-col items-center text-center">
        <div className="relative mb-8">
          <div className="rounded-2xl border border-border-soft bg-navy/80 p-4 shadow-[0_16px_50px_rgba(0,0,0,0.4)]">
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

          {!isError ? (
            <div
              aria-hidden
              className="absolute -inset-3 -z-10 animate-pulse rounded-[22px] bg-accent/10 blur-md"
            />
          ) : null}
        </div>

        {!isError ? (
          <>
            <div className="relative mb-5 size-12">
              <div className="absolute inset-0 rounded-full border-2 border-border" />
              <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-accent" />
            </div>

            <h1 className="text-lg font-semibold tracking-tight text-foreground">
              Preparando sua página
            </h1>
            <p className="mt-2 max-w-[18rem] text-sm leading-relaxed text-muted">
              Baixando o catálogo de produtos para consultas rápidas.
            </p>

            <div className="mt-6 h-1 w-40 overflow-hidden rounded-full bg-surface">
              <div className="h-full w-1/2 animate-[catalog-progress_1.4s_ease-in-out_infinite] rounded-full bg-gradient-to-r from-accent/40 via-accent to-accent/40" />
            </div>
          </>
        ) : (
          <>
            <h1 className="text-lg font-semibold tracking-tight text-foreground">
              Não foi possível carregar
            </h1>
            <p className="mt-2 max-w-[18rem] text-sm leading-relaxed text-muted">
              {erro ?? "Houve um erro ao sincronizar os produtos."}
            </p>

            {onRetry ? (
              <button
                type="button"
                onClick={onRetry}
                className="mt-6 flex h-12 w-full max-w-[14rem] items-center justify-center rounded-2xl bg-accent text-sm font-semibold text-accent-foreground active:scale-[0.98]"
              >
                Tentar novamente
              </button>
            ) : null}
          </>
        )}
      </div>
    </div>
  );
}
