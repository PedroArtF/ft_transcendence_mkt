import { prisma } from '@/lib/prisma';

export class DailyCampaignMetricsRepository {

  async saveMetrics({
    tenant_id,
    cid,
    sent,
    delivered,
    open,
    click,
    bounce,
    date
  }: {
    tenant_id: bigint
    cid: bigint
    sent: number
    delivered: number
    open: number
    click: number
    bounce: number
    date: Date
  }) {
    const normalizedDate = new Date(date);
    normalizedDate.setUTCHours(0, 0, 0, 0);
    return prisma.dailyCampaignMetrics.upsert({
      where: {
        tenant_id_cid_date: {
          tenant_id,
          cid,
          date: normalizedDate
        }
      },
      update: {
        sent_count: sent,
        delivered_count: delivered,
        open_count: open,
        click_count: click,
        bounce_count: bounce,
        updated_at: new Date()
      },
      create: {
        tenant_id,
        cid,
        date: normalizedDate,
        sent_count: sent,
        delivered_count: delivered,
        open_count: open,
        click_count: click,
        bounce_count: bounce
      }
    });
  }
}