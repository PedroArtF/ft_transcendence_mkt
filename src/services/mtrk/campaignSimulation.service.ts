import { CampanhasRepository } from '../../repositories/mtrk/campanhas.repository';
import { ContatosRepository } from '../../repositories/mtrk/contatos.repository';
import { MensagensService } from './mensagens.service';
import { DailyCampaignMetricsRepository } from '../../repositories/analytics/dailyCampaignMetrics.repo';
import { CampaignAudiencesRepository } from "@/repositories/mkt/campaignAudiences.repository";
import { AudienceContactsRepository } from "@/repositories/mkt/audienceContacts.repository";

export class CampaignSimulationService {
  private campanhasRepo = new CampanhasRepository();
  private contatosRepo = new ContatosRepository();
  private mensagensService = new MensagensService();
  private metricsRepo = new DailyCampaignMetricsRepository();
  private campaignAudiencesRepo = new CampaignAudiencesRepository();
  private audienceContactsRepo = new AudienceContactsRepository();

  async simulateCampaignSend(cid: bigint) {
    // 1. Buscar campanha
    const campanha = await this.campanhasRepo.findCampanhaById(cid);
    if (!campanha) throw new Error('Campanha não encontrada');


    // 2. Buscar audiências associadas à campanha
    const campaignAudiences = await this.campaignAudiencesRepo.listAudiencesByCampaign(cid);
    const contatosMap = new Map();

    for (const campaignAudience of campaignAudiences) {
      const audience_id = campaignAudience.audience_id;
      const audienceContacts = await this.audienceContactsRepo.listContactsByAudience(audience_id);
      for (const audienceContact of audienceContacts) {
        if (audienceContact.Contatos) {
          contatosMap.set(audienceContact.Contatos.rid.toString(), audienceContact.Contatos);
        }
      }
    }

    const contatos = Array.from(contatosMap.values());
    const sent = contatos.length;

    // 2.1 Verificar se já existem mensagens para a campanha
    const existing = await this.mensagensService.listMensagensByCampanha(cid, 1, 0);
    if (existing.length > 0) {
      throw new Error("Esta campanha já possui mensagens geradas");
    }

    // 2.2 Garantir que há contatos válidos
    if (sent === 0) {
      throw new Error('Nenhum contato encontrado nas audiências da campanha');
    }

    // 3. Criar mensagens automaticamente em batches
    const batchSize = 100;
    for (let i = 0; i < contatos.length; i += batchSize) {
      const batch = contatos.slice(i, i + batchSize);
      await Promise.all(
        batch.map(contato =>
          this.mensagensService.createMensagem(
            campanha.tenant_id,
            cid,
            contato.rid
          )
        )
      );
    }

    // 4. Calcular métricas simuladas
    const delivery_rate = 0.95;
    const open_rate = 0.60;
    const click_rate = 0.18;
    const bounce_rate = 0.05;

    const delivered = Math.round(sent * delivery_rate);
    const open = Math.round(delivered * open_rate);
    const click = Math.round(delivered * click_rate);
    const bounce = Math.round(sent * bounce_rate);

    // 5. Salvar métricas em analytics.DailyCampaignMetrics
    const now = new Date();
    const normalizedDate = new Date(now);
    normalizedDate.setUTCHours(0, 0, 0, 0);
    await this.metricsRepo.saveMetrics({
      tenant_id: campanha.tenant_id,
      cid,
      sent,
      delivered,
      open,
      click,
      bounce,
      date: normalizedDate,
    });

    // Futuro: geração de eventos pode ser implementada aqui

    return { cid, sent, delivered, open, click, bounce };
  }
}
