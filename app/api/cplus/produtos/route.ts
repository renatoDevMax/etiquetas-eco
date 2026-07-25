import { NextRequest, NextResponse } from "next/server";
import { CplusError, cplusFetch } from "@/lib/cplus";
import {
  buscarPrecoPorCodigo,
  buscarPrecosPorProdutos,
} from "@/lib/cplus-precos";

type CplusProduto = {
  Id?: string;
  CodigoPrincipal?: string;
  CodigoDeBarras?: string;
  Referencia?: string;
  Nome?: string;
  ValorUnitario?: unknown;
  Inativo?: boolean;
  [key: string]: unknown;
};

type CplusProdutosResponse = {
  Paging?: {
    Page?: number;
    Sort?: string;
    Limit?: number;
    MaxLimit?: number;
  };
  Value?: CplusProduto[];
};

const PAGE_LIMIT = 100;
const CODIGO_REGEX = /^\d{6}$/;

function produtoCorrespondeAoCodigo(produto: CplusProduto, codigo: string) {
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

async function listarTodosProdutos() {
  const produtos: CplusProduto[] = [];
  let pagina = 1;

  while (true) {
    const data = await cplusFetch<CplusProdutosResponse>("/v1/Produtos", {
      query: {
        pagina,
        limite: PAGE_LIMIT,
      },
    });

    const pageItems = data.Value ?? [];
    produtos.push(...pageItems);

    if (pageItems.length < PAGE_LIMIT) {
      break;
    }

    pagina += 1;
  }

  return produtos;
}

async function enriquecerComPreco(
  produtos: CplusProduto[],
  usarBuscaPrecoFallback: boolean,
): Promise<CplusProduto[]> {
  if (produtos.length === 0) return produtos;

  const precosPorId = await buscarPrecosPorProdutos(
    produtos.map((produto) => produto.Id).filter((id): id is string => !!id),
  );

  return Promise.all(
    produtos.map(async (produto) => {
      let valorUnitario =
        produto.Id && precosPorId.has(produto.Id)
          ? precosPorId.get(produto.Id)
          : undefined;

      if (valorUnitario === undefined && usarBuscaPrecoFallback) {
        const codigoBusca =
          produto.CodigoDeBarras?.trim() ||
          produto.CodigoPrincipal?.trim() ||
          "";
        const precoBusca = await buscarPrecoPorCodigo(codigoBusca);
        if (precoBusca !== null) {
          valorUnitario = precoBusca;
        }
      }

      return {
        ...produto,
        ValorUnitario: valorUnitario ?? produto.ValorUnitario ?? null,
      };
    }),
  );
}

export async function GET(request: NextRequest) {
  try {
    const codigo = request.nextUrl.searchParams.get("codigo")?.trim() ?? "";

    if (codigo && !CODIGO_REGEX.test(codigo)) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Informe exatamente 6 dígitos para filtrar, ou deixe vazio para listar todos.",
        },
        { status: 400 },
      );
    }

    const todosProdutos = await listarTodosProdutos();
    const filtrados = codigo
      ? todosProdutos.filter((produto) =>
          produtoCorrespondeAoCodigo(produto, codigo),
        )
      : todosProdutos;

    // Preço de venda não vem em /v1/Produtos — buscamos em PrecosDeVenda / buscapreco.
    const produtos = await enriquecerComPreco(filtrados, Boolean(codigo));

    const message = codigo
      ? produtos.length === 0
        ? `Nenhum produto encontrado com o código ${codigo}.`
        : `${produtos.length} produto(s) encontrado(s) com o código ${codigo}.`
      : `${produtos.length} produto(s) encontrado(s).`;

    return NextResponse.json({
      ok: true,
      message,
      total: produtos.length,
      data: produtos,
    });
  } catch (error) {
    if (error instanceof CplusError) {
      return NextResponse.json(
        {
          ok: false,
          message: error.message,
          data: error.payload,
        },
        { status: error.status },
      );
    }

    const message =
      error instanceof Error ? error.message : "Erro inesperado na integração.";

    return NextResponse.json({ ok: false, message }, { status: 500 });
  }
}
