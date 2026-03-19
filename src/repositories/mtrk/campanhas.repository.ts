import { prisma } from "@/lib/prisma";
import type { Campanhas } from "@prisma/client";

export class CampanhasRepository {
  async createCampanha(
    tenant_id: bigint,
    nome: string,
    descricao?: string,
    assunto?: string,
    remetente_nome?: string,
    remetente_email?: string,
    scheduled_at?: Date
  ): Promise<Campanhas> {
    return await prisma.campanhas.create({
      data: {
        tenant_id,
        nome,
        descricao,
        assunto,
        remetente_nome,
        remetente_email,
        scheduled_at,
      },
    });
  }

  async findCampanhaById(cid: bigint): Promise<Campanhas | null> {
    return await prisma.campanhas.findUnique({
      where: { cid },
    });
  }

  async listCampanhasByTenant(
    tenant_id: bigint,
    limit: number,
    offset: number
  ): Promise<Campanhas[]> {
    return await prisma.campanhas.findMany({
      where: { tenant_id },
      skip: offset,
      take: limit,
      orderBy: { created_at: "desc" },
    });
  }

  async updateCampanhaStatus(cid: bigint, status: string): Promise<Campanhas> {
    return await prisma.campanhas.update({
      where: { cid },
      data: { status },
    });
  }

  async scheduleCampanha(cid: bigint, scheduled_at: Date): Promise<Campanhas> {
    return await prisma.campanhas.update({
      where: { cid },
      data: { scheduled_at },
    });
  }
}
