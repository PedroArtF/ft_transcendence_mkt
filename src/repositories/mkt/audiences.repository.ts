import { prisma } from "@/lib/prisma";
import type { Audiences } from "@prisma/client";

export class AudiencesRepository {
  async createAudience(tenant_id: bigint, name: string, description?: string): Promise<Audiences> {
    return await prisma.audiences.create({
      data: {
        tenant_id,
        name,
        description,
      },
    });
  }

  async findAudienceById(audience_id: bigint): Promise<Audiences | null> {
    return await prisma.audiences.findUnique({
      where: { audience_id },
    });
  }

  async listAudiencesByTenant(tenant_id: bigint, limit: number, offset: number): Promise<Audiences[]> {
    return await prisma.audiences.findMany({
      where: { tenant_id },
      skip: offset,
      take: limit,
      orderBy: { created_at: "desc" },
    });
  }

  async updateAudienceStatus(audience_id: bigint, status: string): Promise<Audiences> {
    return await prisma.audiences.update({
      where: { audience_id },
      data: { status },
    });
  }
}
