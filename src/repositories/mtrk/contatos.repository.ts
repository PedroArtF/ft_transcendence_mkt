
import { prisma } from "@/lib/prisma";
import type { Contatos } from "@prisma/client";

export class ContatosRepository {
  async createContato(tenant_id: bigint, email: string, nome?: string): Promise<Contatos> {
    return await prisma.contatos.create({
      data: {
        tenant_id,
        email,
        nome,
      },
    });
  }

  async findContatoByEmail(tenant_id: bigint, email: string): Promise<Contatos | null> {
    return await prisma.contatos.findFirst({
      where: {
        tenant_id,
        email,
      },
    });
  }

  async findContatoById(rid: bigint): Promise<Contatos | null> {
    return await prisma.contatos.findUnique({
      where: { rid },
    });
  }

  async listContatosByTenant(tenant_id: bigint, limit: number, offset: number): Promise<Contatos[]> {
    return await prisma.contatos.findMany({
      where: { tenant_id },
      skip: offset,
      take: limit,
      orderBy: { rid: "asc" },
    });
  }

  async updateContatoStatus(rid: bigint, status: string): Promise<Contatos> {
    return await prisma.contatos.update({
      where: { rid },
      data: { status },
    });
  }
}
