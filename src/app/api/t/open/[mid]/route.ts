import { NextResponse } from "next/server";
import { EventosService } from "@/services/mtrk/eventos.service";
import { MensagensService } from "@/services/mtrk/mensagens.service";

const eventosService = new EventosService();
const mensagensService = new MensagensService();

export async function GET(
  request: Request,
  { params }: { params: { mid: string } }
) {
  const { mid } = params;

  if (!mid) {
    return NextResponse.json(
      { error: "mid obrigatório" },
      { status: 400 }
    );
  }

  try {
    const mensagem = await mensagensService.getMensagem(BigInt(mid));

    if (!mensagem) {
      return NextResponse.json(
        { error: "Mensagem não encontrada" },
        { status: 404 }
      );
    }

    await eventosService.createEvento(
      mensagem.tenant_id,
      mensagem.mid,
      mensagem.rid,
      "open"
    );

    // pixel PNG transparente 1x1
    const pixel = Uint8Array.from(
      atob("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMBAA0A9l8AAAAASUVORK5CYII="),
      c => c.charCodeAt(0)
    );

    return new NextResponse(pixel, {
      status: 200,
      headers: {
        "Content-Type": "image/png",
        "Cache-Control": "no-cache, no-store, must-revalidate"
      }
    });

  } catch {
    return NextResponse.json(
      { error: "Erro ao registrar evento de abertura" },
      { status: 500 }
    );
  }
}