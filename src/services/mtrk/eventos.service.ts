import { EventosRepository } from "@/repositories/mtrk/eventos.repository";
import type { Eventos } from "@prisma/client";

export class EventosService {
  private eventosRepo = new EventosRepository();

  async createEvento(
    tenant_id: bigint,
    mid: bigint,
    rid: bigint,
    tipo: string,
    lid?: bigint,
    reason?: string,
    source?: string,
    source_ip?: string,
    user_agent?: string,
    meta_json?: string
  ): Promise<Eventos> {
    return await this.eventosRepo.createEvento(
      tenant_id,
      mid,
      rid,
      tipo,
      lid,
      reason,
      source,
      source_ip,
      user_agent,
      meta_json
    );
  }

  async getEvento(eid: bigint): Promise<Eventos> {
    const evento = await this.eventosRepo.findEventoById(eid);
    if (!evento) throw new Error("Evento não encontrado");
    return evento;
  }

  async listEventosByMensagem(
    mid: bigint,
    limit: number,
    offset: number
  ): Promise<Eventos[]> {
    return await this.eventosRepo.listEventosByMensagem(mid, limit, offset);
  }

  async listEventosByContato(
    rid: bigint,
    limit: number,
    offset: number
  ): Promise<Eventos[]> {
    return await this.eventosRepo.listEventosByContato(rid, limit, offset);
  }
}
