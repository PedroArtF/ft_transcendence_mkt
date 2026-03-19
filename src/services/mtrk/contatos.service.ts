import { ContatosRepository } from "@/repositories/mtrk/contatos.repository";
import type { Contatos } from "@prisma/client";

export class ContatosService {
  private contatosRepo = new ContatosRepository();

  async createContato(
    tenant_id: bigint,
    email: string,
    nome?: string
  ): Promise<Contatos> {
    const existing = await this.contatosRepo.findContatoByEmail(tenant_id, email);
    if (existing) throw new Error("Contato já existe");
    return await this.contatosRepo.createContato(tenant_id, email, nome);
  }

  async getContato(rid: bigint): Promise<Contatos> {
    const contato = await this.contatosRepo.findContatoById(rid);
    if (!contato) throw new Error("Contato não encontrado");
    return contato;
  }

  async listContatos(
    tenant_id: bigint,
    limit: number,
    offset: number
  ): Promise<Contatos[]> {
    return await this.contatosRepo.listContatosByTenant(tenant_id, limit, offset);
  }

  async updateContatoStatus(rid: bigint, status: string): Promise<Contatos> {
    return await this.contatosRepo.updateContatoStatus(rid, status);
  }
}
