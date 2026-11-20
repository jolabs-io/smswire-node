import type {
  Campaign,
  CampaignList,
  CampaignPreview,
  CampaignResults,
  CampaignSendResult,
  CreateCampaignParams,
  UpdateCampaignParams,
} from '../types';
import type { Call } from './messages';

/**
 * Campaigns: a send with a name, an audience, who to leave out and when. A campaign is made as a
 * draft and nothing goes out until `send`, so an audience can be built up over several calls and
 * checked with `preview` first. Each run is an ordinary batch.
 */
export class Campaigns {
  constructor(
    private readonly call: Call,
    private readonly base: string,
  ) {}

  /**
   * Makes a draft. Marketing needs `consent: true` -- that the recipients agreed to hear from
   * you -- and `stop_footer` ends every marketing message with your opt-out line. With `cron` it
   * repeats instead of sending once.
   */
  create(params: CreateCampaignParams): Promise<Campaign> {
    return this.call({ method: 'POST', path: this.base, body: params, idempotent: false });
  }

  list(): Promise<CampaignList> {
    return this.call({ method: 'GET', path: this.base, idempotent: true });
  }

  get(id: string): Promise<Campaign> {
    return this.call({ method: 'GET', path: this.one(id), idempotent: true });
  }

  /** Absent fields stay as they are, and the change reaches the runs still to come. */
  update(id: string, params: UpdateCampaignParams): Promise<Campaign> {
    return this.call({ method: 'PATCH', path: this.one(id), body: params, idempotent: true });
  }

  /** The campaign goes; its runs stay in the message log. */
  async delete(id: string): Promise<void> {
    await this.call({ method: 'DELETE', path: this.one(id), idempotent: true });
  }

  /** Who it would reach right now: groups read, duplicates dropped, exclusions applied. */
  preview(id: string): Promise<CampaignPreview> {
    return this.call({ method: 'GET', path: `${this.one(id)}/preview`, idempotent: true });
  }

  /** How it did: delivery, SMS parts, replies and the opt-outs it cost. */
  results(id: string): Promise<CampaignResults> {
    return this.call({ method: 'GET', path: `${this.one(id)}/results`, idempotent: true });
  }

  /** Starts it: `queued` with a batch, or `scheduled` when it waits for its time or its cron. */
  send(id: string): Promise<CampaignSendResult> {
    return this.call({ method: 'POST', path: `${this.one(id)}/send`, idempotent: false });
  }

  /** Holds every run still going, or lets them carry on. */
  control(id: string, status: 'running' | 'paused'): Promise<Campaign> {
    return this.call({ method: 'POST', path: `${this.one(id)}/control`, body: { status }, idempotent: true });
  }

  /** Stops it for good: what is still on the server is cancelled and refunded. */
  cancel(id: string): Promise<Campaign> {
    return this.call({ method: 'POST', path: `${this.one(id)}/cancel`, idempotent: true });
  }

  private one(id: string) {
    return `${this.base}/${encodeURIComponent(id)}`;
  }
}
