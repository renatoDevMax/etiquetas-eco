"use client";

import { useRef, useState } from "react";
import { AdicionarProdutoModal } from "@/components/adicionar-produto-modal";
import { FolhaA4 } from "@/components/folha-a4";
import { MenuAcoesOverlay } from "@/components/menu-acoes-overlay";
import {
  MenuOption,
  PaginaAcoesFooter,
} from "@/components/pagina-acoes-footer";
import {
  EtiquetasProvider,
  useEtiquetas,
} from "@/contexts/etiquetas-context";
import { ProdutoCplus } from "@/lib/etiquetas";
import { gerarPdfFolhaA4 } from "@/lib/gerar-pdf-folha";

function NovasEtiquetasContent() {
  const folhaRef = useRef<HTMLDivElement>(null);
  const { etiquetas, slotsRestantes, adicionarProduto } = useEtiquetas();

  const [menuAberto, setMenuAberto] = useState(false);
  const [adicionarAberto, setAdicionarAberto] = useState(false);
  const [gerandoPdf, setGerandoPdf] = useState(false);
  const [statusPdf, setStatusPdf] = useState<string | null>(null);

  async function handleGerarPdf() {
    const folha = folhaRef.current;
    if (!folha || gerandoPdf) return;

    setGerandoPdf(true);
    setStatusPdf("Gerando PDF...");

    try {
      await gerarPdfFolhaA4(folha, {
        filename: `etiquetas-ecoclean-${new Date()
          .toISOString()
          .slice(0, 10)}.pdf`,
      });
      setStatusPdf("PDF baixado.");
    } catch (error) {
      console.error("Falha ao gerar PDF:", error);
      setStatusPdf("Não foi possível gerar o PDF. Tente novamente.");
    } finally {
      setGerandoPdf(false);
      window.setTimeout(() => setStatusPdf(null), 3500);
    }
  }

  function handleSelectOption(option: MenuOption) {
    if (option === "Adicionar Produto") {
      setAdicionarAberto(true);
      return;
    }

    if (option === "Gerar PDF") {
      void handleGerarPdf();
    }
  }

  function handleAdicionarProduto(produto: ProdutoCplus) {
    console.log("Produto selecionado:", produto);
    console.log("ValorUnitario:", produto.ValorUnitario);
    adicionarProduto(produto);
  }

  return (
    <>
      <div className="flex h-dvh flex-col overflow-hidden bg-background">
        <header className="flex shrink-0 items-center justify-center border-b border-border px-4 py-4">
          <h1 className="text-base font-semibold tracking-tight text-foreground">
            Visualização de Página
          </h1>
        </header>

        <main className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden px-3 py-3">
          <FolhaA4 ref={folhaRef} etiquetas={etiquetas} />

          {gerandoPdf || statusPdf ? (
            <div
              className="absolute bottom-4 left-1/2 z-20 -translate-x-1/2 rounded-full border border-border bg-surface/95 px-4 py-2 text-xs font-medium text-foreground shadow-lg backdrop-blur-sm"
              role="status"
            >
              {statusPdf ?? "Gerando PDF..."}
            </div>
          ) : null}
        </main>

        <PaginaAcoesFooter onOpenMenu={() => setMenuAberto(true)} />
      </div>

      <MenuAcoesOverlay
        open={menuAberto}
        onClose={() => setMenuAberto(false)}
        onSelectOption={handleSelectOption}
      />

      <AdicionarProdutoModal
        open={adicionarAberto}
        onClose={() => setAdicionarAberto(false)}
        onSelect={handleAdicionarProduto}
        slotsRestantes={slotsRestantes}
      />
    </>
  );
}

export function NovasEtiquetasView() {
  return (
    <EtiquetasProvider>
      <NovasEtiquetasContent />
    </EtiquetasProvider>
  );
}
