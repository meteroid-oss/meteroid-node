// this file is @generated

import {
  type WebhookDelivery,
  WebhookDeliverySerializer,
} from "../models/webhookDelivery.js";
import type { APIPromise } from "../apiPromise.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `resend`. */
export interface WebhooksDeliveriesResendOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey?: string | undefined;
}

/**
 * The webhooks deliveries operations, reached through the client's `webhooks.deliveries`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class WebhooksDeliveries {
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /**
   * Get a webhook delivery
   *
   * One event queued for one endpoint, as its endpoint's deliveries list it: where it is in its
   * retry cycle and the last answer.
   */
  public retrieve(
    id: string,
    requestOptions?: RequestOptions
  ): APIPromise<WebhookDelivery> {
    const request = new MeteroidRequest("GET", "/api/v2/webhooks/deliveries/{id}");

    request.setPathParam("id", id);
    return request.send(this.requestCtx, WebhookDeliverySerializer.parse, requestOptions);
  }

  /**
   * Resend a webhook delivery
   *
   * Sends the event to the same endpoint again, now, as the same delivery (then `manual`).
   * Attempt numbers continue from the last; an ended delivery gets a fresh retry budget. Refused
   * while the endpoint is disabled or the delivery is being sent.
   */
  public resend(
    id: string,
    options?: WebhooksDeliveriesResendOptions,
    requestOptions?: RequestOptions
  ): APIPromise<WebhookDelivery> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/webhooks/deliveries/{id}/resend"
    );

    request.setPathParam("id", id);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(this.requestCtx, WebhookDeliverySerializer.parse, requestOptions);
  }
}
