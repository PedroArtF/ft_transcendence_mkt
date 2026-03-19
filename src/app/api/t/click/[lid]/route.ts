import { NextResponse } from "next/server";
import { LinksService } from "@/services/mtrk/links.service";
import { EventosService } from "@/services/mtrk/eventos.service";
import { MensagensService } from "@/services/mtrk/mensagens.service";

const linksService = new LinksService();
const eventosService = new EventosService();
const mensagensService = new MensagensService();

export async function GET(
  request: Request,
  { params }: { params: { lid: string } }
) {
  const { lid } = params;

  if (!lid) {
    return NextResponse.json(
      { error: "lid obrigatório" },
      { status: 400 }
    );
  }

  try {
    const link = await linksService.getLink(BigInt(lid));

    if (!link) {
      return NextResponse.json(
        { error: "Link não encontrado" },
        { status: 404 }
      );
    }

    // Buscar mensagem para obter rid
    const mensagem = await mensagensService.getMensagem(link.mid);

    // Registrar evento de click
    await eventosService.createEvento(
      link.tenant_id,
      link.mid,
      mensagem.rid,
      "click",
      link.lid
    );

    // Redirecionar para URL final
    return NextResponse.redirect(new URL(link.url, request.url));

  } catch (error) {
    return NextResponse.json(
      {
        error: "Erro ao registrar evento de clique",
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}