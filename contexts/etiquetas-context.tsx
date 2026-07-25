"use client";

import {
  createContext,
  useCallback,
  useContext,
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
} from "@/lib/etiquetas";

type EtiquetasContextValue = {
  /** 14 slots da folha A4 (null = vazio). */
  etiquetas: Array<EtiquetaProduto | null>;
  /** Apenas os produtos que já estão na folha. */
  produtosEtiquetados: EtiquetaProduto[];
  slotsRestantes: number;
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

  const produtosEtiquetados = useMemo(
    () => etiquetas.filter((item): item is EtiquetaProduto => item !== null),
    [etiquetas],
  );

  const slotsRestantes = useMemo(
    () => etiquetas.filter((item) => item === null).length,
    [etiquetas],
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
              dados.nome ??
              produtoAtualizado.Nome?.trim() ??
              item.nome,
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
      adicionarProduto,
      removerEtiqueta,
      atualizarEtiqueta,
      limparFolha,
    }),
    [
      etiquetas,
      produtosEtiquetados,
      slotsRestantes,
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
