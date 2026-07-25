import { NextResponse } from "next/server";
import { CplusError, cplusFetch } from "@/lib/cplus";

export async function GET() {
  try {
    const data = await cplusFetch("/v1/Health/ValidaToken");

    return NextResponse.json({
      ok: true,
      message: "Conexão com a API C-Plus validada.",
      data,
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
