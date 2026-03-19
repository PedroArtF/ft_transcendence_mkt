import { prisma } from "@/lib/prisma";
import type { Links } from "@prisma/client";

export class LinksRepository {
async createLink(
  tenant_id: bigint,
  mid: bigint,
  url: string,
  url_hash?: Uint8Array
): Promise<Links> {

  const data: any = {
    tenant_id,
    mid,
    url
  }

  if (url_hash) {
    data.url_hash = url_hash
  }

  return await prisma.links.create({
    data
  })
}

  async findLinkById(lid: bigint): Promise<Links | null> {
    return await prisma.links.findUnique({
      where: { lid },
    });
  }

  async listLinksByMensagem(
    mid: bigint,
    limit: number,
    offset: number
  ): Promise<Links[]> {
    return await prisma.links.findMany({
      where: { mid },
      skip: offset,
      take: limit,
    });
  }

  async findLinkByMensagemAndUrl(
    mid: bigint,
    url: string
  ): Promise<Links | null> {
    return await prisma.links.findFirst({
      where: { mid, url },
    });
  }
}
