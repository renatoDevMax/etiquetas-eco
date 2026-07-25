export const MAX_ETIQUETAS = 14;
export const ETIQUETA_LARGURA_CM = 9.5;
export const ETIQUETA_ALTURA_CM = 3.5;
export const A4_LARGURA_CM = 21;
export const A4_ALTURA_CM = 29.7;

export type ProdutoCplus = {
  Id?: string;
  CodigoPrincipal?: string;
  CodigoDeBarras?: string;
  Referencia?: string;
  Nome?: string;
  ValorUnitario?: unknown;
  [key: string]: unknown;
};

export type EtiquetaProduto = {
  instanceId: string;
  produtoId?: string;
  nome: string;
  valorUnitario: unknown;
  /** Dados completos do produto no momento em que foi etiquetado. */
  produto: ProdutoCplus;
};

export function criarSlotsVazios(): Array<EtiquetaProduto | null> {
  return Array.from({ length: MAX_ETIQUETAS }, () => null);
}

export function formatarPreco(valor: unknown): string {
  if (valor === null || valor === undefined || valor === "") {
    return "—";
  }

  const numero =
    typeof valor === "number"
      ? valor
      : Number.parseFloat(String(valor).replace(",", "."));

  if (Number.isNaN(numero)) {
    return String(valor);
  }

  return numero.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

export function criarIdEtiqueta(): string {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID();
  }

  // Fallback para HTTP na rede local (celular), onde randomUUID não existe.
  return `etq-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

export function produtoCorrespondeAoCodigo(
  produto: ProdutoCplus,
  codigo: string,
) {
  const campos = [
    produto.CodigoPrincipal,
    produto.CodigoDeBarras,
    produto.Referencia,
  ];

  return campos.some((campo) => {
    const valor = campo?.trim();
    if (!valor) return false;
    return valor === codigo || valor.endsWith(codigo);
  });
}

export function filtrarProdutosPorCodigo(
  produtos: ProdutoCplus[],
  codigo: string,
) {
  const codigoLimpo = codigo.trim();
  if (!/^\d{6}$/.test(codigoLimpo)) return [];

  return produtos.filter((produto) =>
    produtoCorrespondeAoCodigo(produto, codigoLimpo),
  );
}

export function criarEtiquetaDeProduto(produto: ProdutoCplus): EtiquetaProduto {
  return {
    instanceId: criarIdEtiqueta(),
    produtoId: produto.Id,
    nome: produto.Nome?.trim() || "Produto sem nome",
    valorUnitario: produto.ValorUnitario,
    produto: { ...produto },
  };
}
