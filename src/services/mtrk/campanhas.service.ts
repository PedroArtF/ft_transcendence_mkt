import { CampanhasRepository } from "@/repositories/mtrk/campanhas.repository";
import type { Campanhas } from "@prisma/client";

export class CampanhasService {
  private campanhasRepo = new CampanhasRepository();

  async createCampanha(
    tenant_id: bigint,
    nome: string,
    descricao?: string,
    assunto?: string,
    remetente_nome?: string,
    remetente_email?: string,
    scheduled_at?: Date
  ): Promise<Campanhas> {
    return await this.campanhasRepo.createCampanha(
      tenant_id,
      nome,
      descricao,
      assunto,
      remetente_nome,
      remetente_email,
      scheduled_at
    );
  }

  async getCampanha(cid: bigint): Promise<Campanhas> {
    const campanha = await this.campanhasRepo.findCampanhaById(cid);
    if (!campanha) throw new Error("Campanha não encontrada");
    return campanha;
  }

  async listCampanhas(
    tenant_id: bigint,
    limit: number,
    offset: number
  ): Promise<Campanhas[]> {
    return await this.campanhasRepo.listCampanhasByTenant(
      tenant_id,
      limit,
      offset
    );
  }

  async updateStatus(cid: bigint, status: string): Promise<Campanhas> {
    return await this.campanhasRepo.updateCampanhaStatus(cid, status);
  }

  async scheduleCampanha(cid: bigint, scheduled_at: Date): Promise<Campanhas> {
    return await this.campanhasRepo.scheduleCampanha(cid, scheduled_at);
  }
}
