"use client";

import { FormEvent, useState } from "react";
import { useEtiquetas } from "@/contexts/etiquetas-context";
import { ProdutoCplus, formatarPreco } from "@/lib/etiquetas";

type ConsultaStatus = "idle" | "success" | "error";

type AdicionarProdutoModalProps = {
  open: boolean;
  onClose: () => void;
  onSelect: (produto: ProdutoCplus) => void;
  slotsRestantes: number;
};

export function AdicionarProdutoModal({
  open,
  onClose,
  onSelect,
  slotsRestantes,
}: AdicionarProdutoModalProps) {
  const { catalogoStatus, catalogoTotal, catalogoErro, buscarNoCatalogo } =
    useEtiquetas();

  const [codigo, setCodigo] = useState("");
  const [status, setStatus] = useState<ConsultaStatus>("idle");
  const [message, setMessage] = useState("");
  const [produtos, setProdutos] = useState<ProdutoCplus[]>([]);

  const codigoValido = /^\d{6}$/.test(codigo);
  const catalogoPronto = catalogoStatus === "ready";
  const catalogoCarregando = catalogoStatus === "loading";

  if (!open) return null;

  function handleConsultar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!codigoValido) {
      setStatus("error");
      setMessage("Informe os 6 últimos dígitos do código de barras.");
      setProdutos([]);
      return;
    }

    if (catalogoCarregando) {
      setStatus("error");
      setMessage("Ainda carregando o catálogo de produtos. Aguarde...");
      setProdutos([]);
      return;
    }

    if (!catalogoPronto) {
      setStatus("error");
      setMessage(
        catalogoErro ??
          "Catálogo indisponível. Feche e abra a página para tentar de novo.",
      );
      setProdutos([]);
      return;
    }

    const lista = buscarNoCatalogo(codigo);
    setProdutos(lista);
    setStatus(lista.length > 0 ? "success" : "error");
    setMessage(
      lista.length === 0
        ? `Nenhum produto encontrado com o código ${codigo}.`
        : `${lista.length} produto(s) encontrado(s). Toque para adicionar.`,
    );
  }

  function handleSelect(produto: ProdutoCplus) {
    if (slotsRestantes <= 0) {
      setStatus("error");
      setMessage("A página já está com 14 produtos.");
      return;
    }

    onSelect(produto);
    setCodigo("");
    setProdutos([]);
    setMessage("");
    setStatus("idle");
    onClose();
  }

  function handleClose() {
    setCodigo("");
    setProdutos([]);
    setMessage("");
    setStatus("idle");
    onClose();
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center">
      <button
        type="button"
        aria-label="Fechar consulta"
        className="absolute inset-0 bg-black/70"
        onClick={handleClose}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Adicionar produto"
        className="relative z-10 flex max-h-[85dvh] w-full max-w-lg flex-col rounded-t-2xl border border-border bg-surface sm:rounded-2xl"
      >
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <h2 className="text-base font-semibold text-foreground">
            Adicionar Produto
          </h2>
          <button
            type="button"
            onClick={handleClose}
            className="rounded-lg px-3 py-1.5 text-sm text-muted active:bg-surface-hover"
          >
            Fechar
          </button>
        </div>

        <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-hidden p-4">
          <div className="space-y-1 text-sm text-muted">
            <p>Vagas restantes nesta página: {slotsRestantes}</p>
            <p>
              {catalogoCarregando
                ? "Carregando catálogo de produtos..."
                : catalogoPronto
                  ? `Catálogo pronto · ${catalogoTotal} produto(s)`
                  : catalogoErro ?? "Catálogo indisponível"}
            </p>
          </div>

          <form onSubmit={handleConsultar} className="flex flex-col gap-3">
            <label className="flex flex-col gap-2 text-sm text-muted">
              6 últimos dígitos do código de barras
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={codigo}
                autoFocus
                onChange={(event) => {
                  setCodigo(event.target.value.replace(/\D/g, "").slice(0, 6));
                }}
                placeholder="000000"
                className="rounded-xl border border-border bg-background px-4 py-3 text-center text-lg tracking-[0.3em] text-foreground outline-none focus:border-accent"
                aria-label="Seis últimos dígitos do código de barras"
              />
            </label>

            <button
              type="submit"
              disabled={!codigoValido || catalogoCarregando}
              className="h-12 rounded-xl bg-accent text-sm font-semibold text-accent-foreground disabled:cursor-not-allowed disabled:opacity-50"
            >
              {catalogoCarregando ? "Carregando catálogo..." : "Consultar"}
            </button>
          </form>

          {message ? (
            <p
              className={`text-sm ${
                status === "error" ? "text-red-400" : "text-muted"
              }`}
              role="status"
            >
              {message}
            </p>
          ) : null}

          {produtos.length > 0 ? (
            <ul className="min-h-0 flex-1 space-y-2 overflow-y-auto pb-2">
              {produtos.map((produto, index) => (
                <li key={produto.Id ?? `${produto.CodigoDeBarras}-${index}`}>
                  <button
                    type="button"
                    onClick={() => handleSelect(produto)}
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 text-left transition-colors active:bg-surface-hover"
                  >
                    <p className="font-medium text-foreground">
                      {produto.Nome ?? "Produto sem nome"}
                    </p>
                    <p className="mt-1 text-sm text-muted">
                      {formatarPreco(produto.ValorUnitario)}
                      {produto.CodigoDeBarras
                        ? ` · ${produto.CodigoDeBarras}`
                        : null}
                    </p>
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </div>
  );
}
