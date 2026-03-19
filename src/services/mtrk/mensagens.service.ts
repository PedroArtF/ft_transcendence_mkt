import { MensagensRepository } from "@/repositories/mtrk/mensagens.repository";
import { CampanhasRepository } from "@/repositories/mtrk/campanhas.repository";
import { ContatosRepository } from "@/repositories/mtrk/contatos.repository";
import type { Mensagens } from "@prisma/client";

export class MensagensService {
  private mensagensRepo = new MensagensRepository();
  private campanhasRepo = new CampanhasRepository();
  private contatosRepo = new ContatosRepository();

  async createMensagem(
    tenant_id: bigint,
    cid: bigint,
    rid: bigint,
    subject_override?: string
  ): Promise<Mensagens> {
    const campanha = await this.campanhasRepo.findCampanhaById(cid);
    if (!campanha) throw new Error("Campanha não encontrada");
    const contato = await this.contatosRepo.findContatoById(rid);
    if (!contato) throw new Error("Contato não encontrado");
    return await this.mensagensRepo.createMensagem(
      tenant_id,
      cid,
      rid,
      subject_override
    );
  }

  async getMensagem(mid: bigint): Promise<Mensagens> {
    const mensagem = await this.mensagensRepo.findMensagemById(mid);
    if (!mensagem) throw new Error("Mensagem não encontrada");
    return mensagem;
  }

  async listMensagensByCampanha(
    cid: bigint,
    limit: number,
    offset: number
  ): Promise<Mensagens[]> {
    return await this.mensagensRepo.listMensagensByCampanha(
      cid,
      limit,
      offset
    );
  }

  async listMensagensByContato(
    rid: bigint,
    limit: number,
    offset: number
  ): Promise<Mensagens[]> {
    return await this.mensagensRepo.listMensagensByContato(
      rid,
      limit,
      offset
    );
  }

  async updateMensagemStatus(mid: bigint, status: string): Promise<Mensagens> {
    return await this.mensagensRepo.updateMensagemStatus(mid, status);
  }

  async markMensagemSent(
    mid: bigint,
    smtp_message_id: string,
    sent_at: Date
  ): Promise<Mensagens> {
    return await this.mensagensRepo.updateMensagemSent(
      mid,
      smtp_message_id,
      sent_at
    );
  }
}
