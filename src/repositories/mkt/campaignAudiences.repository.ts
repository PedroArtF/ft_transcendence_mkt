import { prisma } from "@/lib/prisma";
import type { CampaignAudiences } from "@prisma/client";

export class CampaignAudiencesRepository {
  async addAudienceToCampaign(tenant_id: bigint, cid: bigint, audience_id: bigint): Promise<CampaignAudiences> {
    return await prisma.campaignAudiences.create({
      data: {
        tenant_id,
        cid,
        audience_id,
      },
    });
  }

  async listAudiencesByCampaign(cid: bigint): Promise<CampaignAudiences[]> {
    return await prisma.campaignAudiences.findMany({
      where: { cid },
      include: {
        Audiences: true,
      },
    });
  }
}
