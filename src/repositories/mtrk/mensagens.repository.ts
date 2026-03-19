import { prisma } from "@/lib/prisma";
import type { Mensagens } from "@prisma/client";

export class MensagensRepository {
  async createMensagem(
    tenant_id: bigint,
    cid: bigint,
    rid: bigint,
    subject_override?: string
  ): Promise<Mensagens> {
    return await prisma.mensagens.create({
      data: {
        tenant_id,
        cid,
        rid,
        subject_override,
      },
    });
  }

  async findMensagemById(mid: bigint): Promise<Mensagens | null> {
    return await prisma.mensagens.findUnique({
      where: { mid },
    });
  }

  async listMensagensByCampanha(
    cid: bigint,
    limit: number,
    offset: number
  ): Promise<Mensagens[]> {
    return await prisma.mensagens.findMany({
      where: { cid },
      skip: offset,
      take: limit,
      orderBy: { created_at: "desc" },
    });
  }

  async listMensagensByContato(
    rid: bigint,
    limit: number,
    offset: number
  ): Promise<Mensagens[]> {
    return await prisma.mensagens.findMany({
      where: { rid },
      skip: offset,
      take: limit,
      orderBy: { created_at: "desc" },
    });
  }

  async updateMensagemStatus(mid: bigint, status: string): Promise<Mensagens> {
    return await prisma.mensagens.update({
      where: { mid },
      data: { status },
    });
  }

  async updateMensagemSent(
    mid: bigint,
    smtp_message_id: string,
    sent_at: Date
  ): Promise<Mensagens> {
    return await prisma.mensagens.update({
      where: { mid },
      data: { smtp_message_id, sent_at },
    });
  }
}
