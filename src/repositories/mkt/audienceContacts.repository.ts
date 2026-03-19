import { prisma } from "@/lib/prisma";
import type { Prisma } from "@prisma/client";

export class AudienceContactsRepository {

  async addContactToAudience(audience_id: bigint, rid: bigint): Promise<Prisma.AudienceContactsGetPayload<{}>> {
    return await prisma.audienceContacts.create({
      data: {
        audience_id,
        rid,
      },
    });
  }


  async findAudienceContact(audience_id: bigint, rid: bigint): Promise<Prisma.AudienceContactsGetPayload<{}> | null> {
    return await prisma.audienceContacts.findUnique({
      where: {
        audience_id_rid: {
          audience_id,
          rid,
        },
      },
    });
  }

  async listContactsByAudience(
    audience_id: bigint
  ): Promise<Prisma.AudienceContactsGetPayload<{ include: { Contatos: true } }>[]> {
    return await prisma.audienceContacts.findMany({
      where: { audience_id },
      include: {
        Contatos: true,
      },
    });
  }
}
