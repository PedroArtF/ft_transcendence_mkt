import { LinksRepository } from "@/repositories/mtrk/links.repository";
import type { Links } from "@prisma/client";

export class LinksService {
  private linksRepo = new LinksRepository();

  async createLink(
    tenant_id: bigint,
    mid: bigint,
    url: string,
    url_hash?: Uint8Array
  ): Promise<Links> {
    return await this.linksRepo.createLink(
      tenant_id,
      mid,
      url,
      url_hash
    );
  }

  async getLink(lid: bigint): Promise<Links> {
    const link = await this.linksRepo.findLinkById(lid);
    if (!link) throw new Error("Link não encontrado");
    return link;
  }

  async listLinksByMensagem(
    mid: bigint,
    limit: number,
    offset: number
  ): Promise<Links[]> {
    return await this.linksRepo.listLinksByMensagem(mid, limit, offset);
  }

  async findLinkByMensagemAndUrl(
    mid: bigint,
    url: string
  ): Promise<Links> {
    const link = await this.linksRepo.findLinkByMensagemAndUrl(mid, url);
    if (!link) throw new Error("Link não encontrado");
    return link;
  }
}
