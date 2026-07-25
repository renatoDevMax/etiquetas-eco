"use client";

import { FormEvent, useState } from "react";

type ConsultaStatus = "idle" | "loading" | "success" | "error";

type Produto = {
  Id?: string;
  CodigoPrincipal?: string;
  CodigoDeBarras?: string;
  Referencia?: string;
  Nome?: string;
  [key: string]: unknown;
};

function formatarValor(valor: unknown): string {
  if (valor === null || valor === undefined || valor === "") {
    return "—";
  }

  if (typeof valor === "boolean") {
    return valor ? "Sim" : "Não";
  }

  if (typeof valor === "object") {
    return JSON.stringify(valor, null, 2);
  }

  return String(valor);
}

export function ConsultarButton() {
  const [codigo, setCodigo] = useState("");
  const [status, setStatus] = useState<ConsultaStatus>("idle");
  const [message, setMessage] = useState("");
  const [produtos, setProdutos] = useState<Produto[]>([]);

  const codigoParcialInvalido = codigo.length > 0 && codigo.length < 6;

  async function handleConsultar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (codigoParcialInvalido) {
      setStatus("error");
      setMessage(
        "Informe exatamente 6 dígitos para filtrar, ou deixe vazio para listar todos.",
      );
      setProdutos([]);
      return;
    }

    setStatus("loading");
    setMessage("");
    setProdutos([]);

    try {
      const url =
        codigo.length === 6
          ? `/api/cplus/produtos?codigo=${encodeURIComponent(codigo)}`
          : "/api/cplus/produtos";

      const response = await fetch(url);
      const payload = (await response.json()) as {
        ok?: boolean;
        message?: string;
        data?: Produto[];
      };

      if (!response.ok || !payload.ok) {
        setStatus("error");
        setMessage(payload.message ?? "Falha ao consultar os produtos.");
        return;
      }

      setStatus("success");
      setMessage(payload.message ?? "Consulta realizada com sucesso.");
      setProdutos(payload.data ?? []);
    } catch {
      setStatus("error");
      setMessage("Não foi possível conectar ao servidor.");
    }
  }

  return (
    <div className="flex w-full max-w-3xl flex-col items-center gap-6 py-10">
      <form
        onSubmit={handleConsultar}
        className="flex w-full max-w-sm flex-col items-center gap-4"
      >
        <label className="flex w-full flex-col gap-2 text-sm text-zinc-600 dark:text-zinc-400">
          Código (6 dígitos — opcional)
          <input
            type="text"
            inputMode="numeric"
            maxLength={6}
            value={codigo}
            onChange={(event) => {
              const apenasDigitos = event.target.value
                .replace(/\D/g, "")
                .slice(0, 6);
              setCodigo(apenasDigitos);
            }}
            placeholder="Vazio = todos"
            className="rounded-lg border border-zinc-300 bg-white px-4 py-3 text-center text-lg tracking-[0.3em] text-zinc-900 outline-none focus:border-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-zinc-300"
            aria-label="Código do produto com 6 dígitos, opcional"
          />
        </label>

        <button
          type="submit"
          disabled={status === "loading" || codigoParcialInvalido}
          className="rounded-lg bg-zinc-900 px-8 py-3 text-base font-medium text-white transition-colors hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
        >
          {status === "loading" ? "Consultando..." : "Consultar"}
        </button>
      </form>

      {message ? (
        <p
          className={`text-sm ${
            status === "error"
              ? "text-red-600 dark:text-red-400"
              : "text-zinc-600 dark:text-zinc-400"
          }`}
          role="status"
        >
          {message}
        </p>
      ) : null}

      {produtos.length > 0 ? (
        <div className="max-h-[65vh] w-full overflow-auto rounded-lg border border-zinc-200 dark:border-zinc-800">
          {produtos.map((produto, index) => {
            const itemKey = produto.Id ?? `${produto.CodigoPrincipal}-${index}`;
            const campos = Object.entries(produto).sort(([a], [b]) =>
              a.localeCompare(b, "pt-BR"),
            );

            return (
              <details
                key={itemKey}
                className="group border-b border-zinc-200 open:bg-zinc-50 last:border-b-0 dark:border-zinc-800 dark:open:bg-zinc-900/50"
              >
                <summary className="cursor-pointer list-none px-4 py-3 marker:content-none [&::-webkit-details-marker]:hidden">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-medium text-zinc-900 dark:text-zinc-100">
                        {produto.Nome ?? "Produto sem nome"}
                      </p>
                      <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                        Código: {produto.CodigoPrincipal ?? "—"}
                        {produto.CodigoDeBarras
                          ? ` · Barras: ${produto.CodigoDeBarras}`
                          : null}
                      </p>
                    </div>
                    <span
                      aria-hidden
                      className="mt-1 shrink-0 text-zinc-400 transition-transform group-open:rotate-180"
                    >
                      ▾
                    </span>
                  </div>
                </summary>

                <div className="border-t border-zinc-200 px-4 py-3 dark:border-zinc-800">
                  <dl className="grid gap-2 text-sm sm:grid-cols-[minmax(10rem,auto)_1fr]">
                    {campos.map(([chave, valor]) => (
                      <div key={`${itemKey}-${chave}`} className="contents">
                        <dt className="font-medium text-zinc-700 dark:text-zinc-300">
                          {chave}
                        </dt>
                        <dd className="mb-2 whitespace-pre-wrap break-words text-zinc-600 sm:mb-0 dark:text-zinc-400">
                          {formatarValor(valor)}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </details>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
