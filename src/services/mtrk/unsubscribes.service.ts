import { UnsubscribesRepository } from "@/repositories/mtrk/unsubscribes.repository";
import type { Unsubscribes } from "@prisma/client";

export class UnsubscribesService {
  private unsubscribesRepo = new UnsubscribesRepository();

  async createUnsubscribe(
    tenant_id: bigint,
    rid: bigint,
    scope: string,
    cid?: bigint,
    mid?: bigint,
    reason?: string
  ): Promise<Unsubscribes> {
    return await this.unsubscribesRepo.createUnsubscribe(
      tenant_id,
      rid,
      scope,
      cid,
      mid,
      reason
    );
  }

  async getUnsubscribe(uid: bigint): Promise<Unsubscribes> {
    const unsubscribe = await this.unsubscribesRepo.findUnsubscribeById(uid);
    if (!unsubscribe) throw new Error("Unsubscribe não encontrado");
    return unsubscribe;
  }

  async listUnsubscribesByContato(
    rid: bigint,
    limit: number,
    offset: number
  ): Promise<Unsubscribes[]> {
    return await this.unsubscribesRepo.listUnsubscribesByContato(rid, limit, offset);
  }

  async listUnsubscribesByTenant(
    tenant_id: bigint,
    limit: number,
    offset: number
  ): Promise<Unsubscribes[]> {
    return await this.unsubscribesRepo.listUnsubscribesByTenant(tenant_id, limit, offset);
  }

  async checkGlobalUnsubscribe(
    tenant_id: bigint,
    rid: bigint
  ): Promise<boolean> {
    const unsubscribe = await this.unsubscribesRepo.findGlobalUnsubscribe(tenant_id, rid);
    return !!unsubscribe;
  }
}
