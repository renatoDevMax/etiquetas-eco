import { cplusFetch } from "@/lib/cplus";

type PrecoValor = {
  Preco?: number;
  preco?: number;
  PrecoPromocao?: number;
  precoPromocao?: number;
};

type PrecoDeVenda = {
  IdProduto?: string;
  idProduto?: string;
  PrecoOnline?: PrecoValor;
  precoOnline?: PrecoValor;
  PrecoOffline?: PrecoValor;
  precoOffline?: PrecoValor;
};

type PrecosDeVendaResponse = {
  Value?: PrecoDeVenda[];
  value?: PrecoDeVenda[];
};

type BuscaPrecoResponse = {
  Preco?: number | string;
  preco?: number | string;
  Valor?: number | string;
  valor?: number | string;
  ValorUnitario?: number | string;
  valorUnitario?: number | string;
  Descricao?: string;
  descricao?: string;
  Nome?: string;
  nome?: string;
  [key: string]: unknown;
};

function lerNumero(valor: unknown): number | null {
  if (valor === null || valor === undefined || valor === "") return null;
  const numero =
    typeof valor === "number"
      ? valor
      : Number.parseFloat(String(valor).replace(",", "."));
  return Number.isFinite(numero) ? numero : null;
}

function extrairPrecoDeValor(fonte?: PrecoValor): number | null {
  if (!fonte) return null;

  const promocao = lerNumero(fonte.PrecoPromocao ?? fonte.precoPromocao);
  if (promocao !== null && promocao > 0) return promocao;

  return lerNumero(fonte.Preco ?? fonte.preco);
}

export function extrairPrecoDeVenda(item: PrecoDeVenda): number | null {
  return (
    extrairPrecoDeValor(item.PrecoOnline ?? item.precoOnline) ??
    extrairPrecoDeValor(item.PrecoOffline ?? item.precoOffline)
  );
}

export async function buscarPrecosPorProdutos(
  idsProdutos: string[],
): Promise<Map<string, number>> {
  const precos = new Map<string, number>();
  const idsUnicos = [...new Set(idsProdutos.filter(Boolean))];

  if (idsUnicos.length === 0) return precos;

  const CHUNK = 50;

  for (let i = 0; i < idsUnicos.length; i += CHUNK) {
    const chunk = idsUnicos.slice(i, i + CHUNK);
    const data = await cplusFetch<PrecosDeVendaResponse>("/v1/PrecosDeVenda", {
      query: {
        IdProduto: chunk,
        limite: CHUNK,
      },
    });

    const itens = data.Value ?? data.value ?? [];

    for (const item of itens) {
      const id = item.IdProduto ?? item.idProduto;
      const preco = extrairPrecoDeVenda(item);
      if (id && preco !== null && !precos.has(id)) {
        precos.set(id, preco);
      }
    }
  }

  return precos;
}

export async function buscarPrecoPorCodigo(
  codigo: string,
): Promise<number | null> {
  if (!codigo.trim()) return null;

  try {
    const data = await cplusFetch<BuscaPrecoResponse>(
      "/v1/Produtos/buscapreco",
      {
        query: { codigo },
      },
    );

    return (
      lerNumero(data.ValorUnitario ?? data.valorUnitario) ??
      lerNumero(data.Preco ?? data.preco) ??
      lerNumero(data.Valor ?? data.valor)
    );
  } catch {
    return null;
  }
}
