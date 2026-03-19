import { NextResponse } from "next/server";
import { ContatosService } from "@/services/mtrk/contatos.service";
import type { Contatos } from "@prisma/client";

const contatosService = new ContatosService();

export async function POST(request: Request): Promise<NextResponse> {
  const body = await request.json();
  const { tenant_id, email, nome } = body;
  if (!tenant_id) {
    return NextResponse.json({ error: "tenant_id obrigatório" }, { status: 400 });
  }
  const contato = await contatosService.createContato(
    BigInt(tenant_id),
    email,
    nome
  );
  return NextResponse.json(contato);
}

export async function GET(request: Request): Promise<NextResponse> {
  const url = new URL(request.url);
  const tenant_id = url.searchParams.get("tenant_id");
  const limit = url.searchParams.get("limit");
  const offset = url.searchParams.get("offset");
  if (!tenant_id) {
    return NextResponse.json({ error: "tenant_id obrigatório" }, { status: 400 });
  }
  const contatos = await contatosService.listContatos(
    BigInt(tenant_id),
    limit ? Number(limit) : 20,
    offset ? Number(offset) : 0
  );
  return NextResponse.json(contatos);
}
