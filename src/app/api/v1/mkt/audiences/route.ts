import { NextResponse } from "next/server";
import { AudiencesService } from "@/services/mkt/audiences.service";

const audiencesService = new AudiencesService();

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { tenant_id, name, description } = body;
    if (!tenant_id || !name) {
      return NextResponse.json({ error: "tenant_id e name são obrigatórios" }, { status: 400 });
    }
    const audience = await audiencesService.createAudience(BigInt(tenant_id), name, description);
  return NextResponse.json(
    {
      ...audience,
      audience_id: audience.audience_id.toString(),
      tenant_id: audience.tenant_id.toString()
    },
    { status: 201 }
  );
  } catch (error) {
  console.error(error);
  return NextResponse.json(
    { error: "Erro ao criar audiência", detail: String(error) },
    { status: 500 }
  );
}
}
