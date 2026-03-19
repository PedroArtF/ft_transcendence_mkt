import { NextResponse } from "next/server";
import { CampanhasService } from "@/services/mtrk/campanhas.service";

const campanhasService = new CampanhasService();

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { tenant_id, nome, descricao, inicio, fim, status } = body;

    if (!tenant_id || !nome) {
      return NextResponse.json(
        { error: "tenant_id e nome obrigatórios" },
        { status: 400 }
      );
    }

    const campanha = await campanhasService.createCampanha(
      BigInt(tenant_id),
      nome,
      descricao,
      inicio,
      fim,
      status
    );

    return NextResponse.json(
      {
        ...campanha,
        cid: campanha.cid.toString(),
        tenant_id: campanha.tenant_id.toString(),
      },
      { status: 201 }
    );

  } catch (error: any) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Erro ao criar campanha",
        details: String(error),
      },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);

    const tenant_id = url.searchParams.get("tenant_id");
    const limit = url.searchParams.get("limit");
    const offset = url.searchParams.get("offset");

    if (!tenant_id) {
      return NextResponse.json(
        { error: "tenant_id obrigatório" },
        { status: 400 }
      );
    }

    const campanhas = await campanhasService.listCampanhas(
      BigInt(tenant_id),
      limit ? Number(limit) : 20,
      offset ? Number(offset) : 0
    );

    return NextResponse.json(
      campanhas.map((c) => ({
        ...c,
        cid: c.cid.toString(),
        tenant_id: c.tenant_id.toString(),
      }))
    );

  } catch (error: any) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Erro ao listar campanhas",
        details: String(error),
      },
      { status: 500 }
    );
  }
}