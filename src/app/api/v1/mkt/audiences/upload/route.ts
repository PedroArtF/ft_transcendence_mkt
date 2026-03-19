import { NextResponse } from "next/server";
import { AudiencesService } from "@/services/mkt/audiences.service";

const audiencesService = new AudiencesService();

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { audience_id, tenant_id, rows } = body;
    if (!audience_id || !tenant_id || !Array.isArray(rows)) {
      return NextResponse.json({ error: "audience_id, tenant_id e rows são obrigatórios" }, { status: 400 });
    }
    const result = await audiencesService.addContactsFromCsv(BigInt(audience_id), BigInt(tenant_id), rows);
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json({ error: "Erro ao processar CSV" }, { status: 500 });
  }
}
