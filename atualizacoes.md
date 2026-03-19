// src/app/api/t/click/[lid]/route.ts
// Pasta: src/app/api/t/click/[lid]

import { NextResponse } from "next/server";
import { LinksService } from "@/services/mtrk/links.service";
import { EventosService } from "@/services/mtrk/eventos.service";

const linksService = new LinksService();
const eventosService = new EventosService();

export async function GET(
  request: Request,
  { params }: { params: { lid: string } }
) {
  const { lid } = params;
  if (!lid) {
    return NextResponse.json({ error: "lid obrigatório" }, { status: 400 });
  }
  try {
    const link = await linksService.getLink(BigInt(lid));
    if (!link) {
      return NextResponse.json({ error: "Link não encontrado" }, { status: 404 });
    }
    await eventosService.createEvento(
      link.tenant_id,
      link.mid,
      link.rid,
      "click",
      link.lid
    );
    return NextResponse.redirect(link.url);
  } catch (error) {
    return NextResponse.json({ error: "Erro ao registrar evento de clique", details: error }, { status: 500 });
  }
}
