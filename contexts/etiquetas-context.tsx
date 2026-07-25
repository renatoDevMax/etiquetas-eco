"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  EtiquetaProduto,
  MAX_ETIQUETAS,
  ProdutoCplus,
  criarEtiquetaDeProduto,
  criarSlotsVazios,
  filtrarProdutosPorCodigo,
} from "@/lib/etiquetas";

type CatalogoStatus = "idle" | "loading" | "ready" | "error";

type EtiquetasContextValue = {
  etiquetas: Array<EtiquetaProduto | null>;
  produtosEtiquetados: EtiquetaProduto[];
  slotsRestantes: number;
  catalogoProdutos: ProdutoCplus[];
  catalogoStatus: CatalogoStatus;
  catalogoErro: string | null;
  catalogoTotal: number;
  buscarNoCatalogo: (codigo: string) => ProdutoCplus[];
  recarregarCatalogo: () => Promise<void>;
  adicionarProduto: (produto: ProdutoCplus) => boolean;
  removerEtiqueta: (instanceId: string) => void;
  atualizarEtiqueta: (
    instanceId: string,
    dados: Partial<Pick<EtiquetaProduto, "nome" | "valorUnitario" | "produto">>,
  ) => void;
  limparFolha: () => void;
};

const EtiquetasContext = createContext<EtiquetasContextValue | null>(null);

export function EtiquetasProvider({ children }: { children: ReactNode }) {
  const [etiquetas, setEtiquetas] = useState(criarSlotsVazios);
  const [catalogoProdutos, setCatalogoProdutos] = useState<ProdutoCplus[]>([]);
  const [catalogoStatus, setCatalogoStatus] = useState<CatalogoStatus>("idle");
  const [catalogoErro, setCatalogoErro] = useState<string | null>(null);

  const carregarCatalogo = useCallback(async () => {
    setCatalogoStatus("loading");
    setCatalogoErro(null);

    try {
      const response = await fetch("/api/cplus/produtos");
      const payload = (await response.json()) as {
        ok?: boolean;
        message?: string;
        data?: ProdutoCplus[];
      };

      if (!response.ok || !payload.ok) {
        throw new Error(
          payload.message ?? "Falha ao carregar o catálogo de produtos.",
        );
      }

      setCatalogoProdutos(payload.data ?? []);
      setCatalogoStatus("ready");
    } catch (error) {
      setCatalogoProdutos([]);
      setCatalogoStatus("error");
      setCatalogoErro(
        error instanceof Error
          ? error.message
          : "Não foi possível carregar os produtos.",
      );
    }
  }, []);

  useEffect(() => {
    void carregarCatalogo();
  }, [carregarCatalogo]);

  const produtosEtiquetados = useMemo(
    () => etiquetas.filter((item): item is EtiquetaProduto => item !== null),
    [etiquetas],
  );

  const slotsRestantes = useMemo(
    () => etiquetas.filter((item) => item === null).length,
    [etiquetas],
  );

  const buscarNoCatalogo = useCallback(
    (codigo: string) => filtrarProdutosPorCodigo(catalogoProdutos, codigo),
    [catalogoProdutos],
  );

  const adicionarProduto = useCallback((produto: ProdutoCplus) => {
    let adicionado = false;

    setEtiquetas((atual) => {
      const proximoIndice = atual.findIndex((item) => item === null);
      if (proximoIndice === -1) return atual;

      const proxima = [...atual];
      proxima[proximoIndice] = criarEtiquetaDeProduto(produto);
      adicionado = true;

      console.log(
        "Produtos etiquetados na folha:",
        proxima.filter((item): item is EtiquetaProduto => item !== null),
      );

      return proxima;
    });

    return adicionado;
  }, []);

  const removerEtiqueta = useCallback((instanceId: string) => {
    setEtiquetas((atual) =>
      atual.map((item) => (item?.instanceId === instanceId ? null : item)),
    );
  }, []);

  const atualizarEtiqueta = useCallback(
    (
      instanceId: string,
      dados: Partial<
        Pick<EtiquetaProduto, "nome" | "valorUnitario" | "produto">
      >,
    ) => {
      setEtiquetas((atual) =>
        atual.map((item) => {
          if (!item || item.instanceId !== instanceId) return item;

          const produtoAtualizado = dados.produto
            ? { ...item.produto, ...dados.produto }
            : item.produto;

          return {
            ...item,
            ...dados,
            produto: produtoAtualizado,
            nome:
              dados.nome ?? produtoAtualizado.Nome?.trim() ?? item.nome,
            valorUnitario:
              dados.valorUnitario ??
              produtoAtualizado.ValorUnitario ??
              item.valorUnitario,
          };
        }),
      );
    },
    [],
  );

  const limparFolha = useCallback(() => {
    setEtiquetas(criarSlotsVazios());
  }, []);

  const value = useMemo(
    () => ({
      etiquetas,
      produtosEtiquetados,
      slotsRestantes,
      catalogoProdutos,
      catalogoStatus,
      catalogoErro,
      catalogoTotal: catalogoProdutos.length,
      buscarNoCatalogo,
      recarregarCatalogo: carregarCatalogo,
      adicionarProduto,
      removerEtiqueta,
      atualizarEtiqueta,
      limparFolha,
    }),
    [
      etiquetas,
      produtosEtiquetados,
      slotsRestantes,
      catalogoProdutos,
      catalogoStatus,
      catalogoErro,
      buscarNoCatalogo,
      carregarCatalogo,
      adicionarProduto,
      removerEtiqueta,
      atualizarEtiqueta,
      limparFolha,
    ],
  );

  return (
    <EtiquetasContext.Provider value={value}>
      {children}
    </EtiquetasContext.Provider>
  );
}

export function useEtiquetas() {
  const context = useContext(EtiquetasContext);

  if (!context) {
    throw new Error("useEtiquetas deve ser usado dentro de EtiquetasProvider.");
  }

  return context;
}

export { MAX_ETIQUETAS };
