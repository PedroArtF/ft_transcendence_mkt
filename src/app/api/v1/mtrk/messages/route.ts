import { NextResponse } from "next/server";
import { MensagensService } from "@/services/mtrk/mensagens.service";

const mensagensService = new MensagensService();

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { tenant_id, cid, rid } = body;
    if (!tenant_id) {
      return NextResponse.json({ error: "tenant_id obrigatório" }, { status: 400 });
    }
    if (!cid) {
      return NextResponse.json({ error: "cid obrigatório" }, { status: 400 });
    }
    if (!rid) {
      return NextResponse.json({ error: "rid obrigatório" }, { status: 400 });
    }
    const mensagem = await mensagensService.createMensagem(
      BigInt(tenant_id),
      BigInt(cid),
      BigInt(rid)
    );
    return NextResponse.json(mensagem, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Erro ao criar mensagem", details: error }, { status: 500 });
  }
}
