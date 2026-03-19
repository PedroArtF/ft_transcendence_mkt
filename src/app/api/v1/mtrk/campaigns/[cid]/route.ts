import { NextResponse } from "next/server";
import { CampanhasService } from "@/services/mtrk/campanhas.service";

const campanhasService = new CampanhasService();

export async function GET(
  request: Request,
  { params }: { params: { cid: string } }
) {
  const { cid } = params;

  if (!cid) {
    return NextResponse.json(
      { error: "cid obrigatório" },
      { status: 400 }
    );
  }

  try {
    const campanha = await campanhasService.getCampanha(BigInt(cid));
    return NextResponse.json(campanha);
  } catch {
    return NextResponse.json(
      { error: "Erro ao buscar campanha" },
      { status: 500 }
    );
  }
}