import { NextRequest, NextResponse } from 'next/server';
import { CampaignSimulationService } from '@/services/mtrk/campaignSimulation.service';

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ cid: string }> }
) {
  const { cid } = await context.params;

  // Validação do cid
  if (!cid || isNaN(Number(cid))) {
    return NextResponse.json(
      { error: "cid inválido" },
      { status: 400 }
    );
  }

  const campaignId = BigInt(cid);
  const simulationService = new CampaignSimulationService();
  try {
    const metrics = await simulationService.simulateCampaignSend(campaignId);
    return NextResponse.json({
      cid: metrics.cid.toString(),
      sent: metrics.sent,
      delivered: metrics.delivered,
      open: metrics.open,
      click: metrics.click,
      bounce: metrics.bounce
    });
  } catch (error: any) {
    const message = error.message || "Erro interno";

    if (message.includes("not found")) {
      return NextResponse.json({ error: message }, { status: 404 });
    }

    if (message.includes("already")) {
      return NextResponse.json({ error: message }, { status: 409 });
    }

    if (message.includes("no contacts")) {
      return NextResponse.json({ error: message }, { status: 400 });
    }

    return NextResponse.json({ error: message }, { status: 500 });
  }
}
