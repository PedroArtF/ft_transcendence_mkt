import { prisma } from "@/lib/prisma";
import type { Unsubscribes, Prisma } from "@prisma/client";

export class UnsubscribesRepository {

  async createUnsubscribe(
    tenant_id: bigint,
    rid: bigint,
    scope: string,
    cid?: bigint,
    mid?: bigint,
    reason?: string
  ): Promise<Unsubscribes> {

    const data: Prisma.UnsubscribesUncheckedCreateInput = {
      tenant_id,
      rid,
      scope,
    };

    if (cid !== undefined) data.cid = cid;
    if (mid !== undefined) data.mid = mid;
    if (reason !== undefined) data.reason = reason;

    return await prisma.unsubscribes.create({ data });
  }

  async findUnsubscribeById(uid: bigint): Promise<Unsubscribes | null> {
    return await prisma.unsubscribes.findUnique({
      where: { uid },
    });
  }

  async listUnsubscribesByContato(
    rid: bigint,
    limit: number,
    offset: number
  ): Promise<Unsubscribes[]> {
    return await prisma.unsubscribes.findMany({
      where: { rid },
      skip: offset,
      take: limit,
      orderBy: { created_at: "desc" },
    });
  }

  async listUnsubscribesByTenant(
    tenant_id: bigint,
    limit: number,
    offset: number
  ): Promise<Unsubscribes[]> {
    return await prisma.unsubscribes.findMany({
      where: { tenant_id },
      skip: offset,
      take: limit,
      orderBy: { created_at: "desc" },
    });
  }

  async findGlobalUnsubscribe(
    tenant_id: bigint,
    rid: bigint
  ): Promise<Unsubscribes | null> {
    return await prisma.unsubscribes.findFirst({
      where: {
        tenant_id,
        rid,
        scope: "global",
      },
    });
  }
}