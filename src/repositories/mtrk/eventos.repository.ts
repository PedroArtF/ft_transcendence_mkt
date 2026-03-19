import { prisma } from "@/lib/prisma";
import type { Eventos } from "@prisma/client";

export class EventosRepository {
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
    return await prisma.eventos.create({
      data: {
        tenant_id,
        mid,
        rid,
        tipo,
        lid,
        reason,
        source,
        source_ip,
        user_agent,
        meta_json,
      },
    });
  }

  async findEventoById(eid: bigint): Promise<Eventos | null> {
    return await prisma.eventos.findUnique({
      where: { eid },
    });
  }

  async listEventosByMensagem(
    mid: bigint,
    limit: number,
    offset: number
  ): Promise<Eventos[]> {
    return await prisma.eventos.findMany({
      where: { mid },
      skip: offset,
      take: limit,
      orderBy: { created_at: "desc" },
    });
  }

  async listEventosByContato(
    rid: bigint,
    limit: number,
    offset: number
  ): Promise<Eventos[]> {
    return await prisma.eventos.findMany({
      where: { rid },
      skip: offset,
      take: limit,
      orderBy: { created_at: "desc" },
    });
  }
}
