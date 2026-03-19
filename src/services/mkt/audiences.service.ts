import { AudiencesRepository } from "@/repositories/mkt/audiences.repository";
import { AudienceContactsRepository } from "@/repositories/mkt/audienceContacts.repository";
import { ContatosRepository } from "@/repositories/mtrk/contatos.repository";
import type { Audiences } from "@prisma/client";

export class AudiencesService {
  private audiencesRepo = new AudiencesRepository();
  private audienceContactsRepo = new AudienceContactsRepository();
  private contatosRepo = new ContatosRepository();

  async createAudience(tenant_id: bigint, name: string, description?: string): Promise<Audiences> {
    return await this.audiencesRepo.createAudience(tenant_id, name, description);
  }

 async addContactToAudience(
  audience_id: bigint,
  email: string,
  tenant_id: bigint,
  name?: string
) {
  let contato = await this.contatosRepo.findContatoByEmail(tenant_id, email);

  if (!contato) {
    contato = await this.contatosRepo.createContato(tenant_id, email, name);
  }

  const exists = await this.audienceContactsRepo.findAudienceContact(
    audience_id,
    contato.rid
  );

  if (!exists) {
    await this.audienceContactsRepo.addContactToAudience(
      audience_id,
      contato.rid
    );
  }

  return contato;
}

  async addContactsFromCsv(audience_id: bigint, tenant_id: bigint, rows: { email: string; name?: string }[]) {
    let added = 0;
    for (const row of rows) {
      const contato = await this.addContactToAudience(audience_id, row.email, tenant_id, row.name);
      if (contato) {
        added++;
      }
    }
    return {
      total: rows.length,
      added,
    };
  }
}
