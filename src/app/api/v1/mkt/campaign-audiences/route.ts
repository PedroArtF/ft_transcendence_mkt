import { NextResponse } from "next/server";
import { CampaignAudiencesRepository } from "@/repositories/mkt/campaignAudiences.repository";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { tenant_id, cid, audience_id } = body;

    if (
      tenant_id === undefined ||
      cid === undefined ||
      audience_id === undefined
    ) {
      return NextResponse.json(
        {
          error: "Campos obrigatórios ausentes",
          details: "tenant_id, cid e audience_id são obrigatórios",
        },
        { status: 400 }
      );
    }

    // Converte para BigInt
    let tenantIdBigInt, cidBigInt, audienceIdBigInt;

    try {
      tenantIdBigInt = BigInt(tenant_id);
      cidBigInt = BigInt(cid);
      audienceIdBigInt = BigInt(audience_id);
    } catch (error) {
      return NextResponse.json(
        {
          error: "IDs devem ser números inteiros válidos",
          details: String(error),
        },
        { status: 400 }
      );
    }

    const repository = new CampaignAudiencesRepository();

    await repository.addAudienceToCampaign(
      tenantIdBigInt,
      cidBigInt,
      audienceIdBigInt
    );

    return NextResponse.json({
      tenant_id: tenantIdBigInt.toString(),
      cid: cidBigInt.toString(),
      audience_id: audienceIdBigInt.toString(),
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Erro ao associar audiência à campanha",
        details: String(error),
      },
      { status: 500 }
    );
  }
}