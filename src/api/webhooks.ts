// this file is @generated

import { WebhooksDeliveries } from "./webhooksDeliveries.js";
import { WebhooksEndpoints } from "./webhooksEndpoints.js";
import { WebhooksEvents } from "./webhooksEvents.js";
import type { MeteroidRequestContext } from "../request.js";

/**
 * The webhooks operations, reached through the client's `webhooks`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class Webhooks {
  private _deliveries?: WebhooksDeliveries;
  private _endpoints?: WebhooksEndpoints;
  private _events?: WebhooksEvents;
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /** The deliveries operations. */
  public get deliveries(): WebhooksDeliveries {
    this._deliveries ??= new WebhooksDeliveries(this.requestCtx);
    return this._deliveries;
  }

  /** The endpoints operations. */
  public get endpoints(): WebhooksEndpoints {
    this._endpoints ??= new WebhooksEndpoints(this.requestCtx);
    return this._endpoints;
  }

  /** The events operations. */
  public get events(): WebhooksEvents {
    this._events ??= new WebhooksEvents(this.requestCtx);
    return this._events;
  }
}
