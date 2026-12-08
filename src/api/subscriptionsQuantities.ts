// this file is @generated

import { type ChangePreview, ChangePreviewSerializer } from "../models/changePreview.js";
import {
  type ChangeQuantity,
  ChangeQuantitySerializer,
} from "../models/changeQuantity.js";
import { type ChangeResult, ChangeResultSerializer } from "../models/changeResult.js";
import type { APIPromise } from "../apiPromise.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `update`. */
export interface SubscriptionsQuantitiesUpdateOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey: string;
}

/**
 * The subscriptions quantities operations, reached through the client's `subscriptions.quantities`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class SubscriptionsQuantities {
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /**
   * Change a seat count
   *
   * Sets (`set`) or changes (`delta`) the count, per the quantity's policies: an immediate
   * increase is prorated and invoiced; a decrease waits for the period's end unless the quantity
   * gives unused time back. With `activation: on_payment`, an increase applies once its invoice
   * is paid: the answer is `pending_payment`, the invoice in `awaiting_payment`.
   */
  public update(
    idOrExternalId: string,
    quantity: string,
    changeQuantity: ChangeQuantity,
    options: SubscriptionsQuantitiesUpdateOptions,
    requestOptions?: RequestOptions
  ): APIPromise<ChangeResult> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/subscriptions/{id_or_external_id}/quantities/{quantity}"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setPathParam("quantity", quantity);
    request.setHeaderParam("Idempotency-Key", options.idempotencyKey);
    request.setBody(ChangeQuantitySerializer.serialize(changeQuantity));
    return request.send(this.requestCtx, ChangeResultSerializer.parse, requestOptions);
  }

  /**
   * Preview a seat change
   *
   * What a `set` or `delta` of the count would bill, nothing written: the prorated invoice of an
   * immediate increase, and the subscription after, with its new count and MRR. The count is
   * checked against the charge's bounds. With `activation: on_payment`, the invoice is the one
   * the increase waits on.
   */
  public preview(
    idOrExternalId: string,
    quantity: string,
    changeQuantity: ChangeQuantity,
    requestOptions?: RequestOptions
  ): APIPromise<ChangePreview> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/subscriptions/{id_or_external_id}/quantities/{quantity}/preview"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setPathParam("quantity", quantity);
    request.setBody(ChangeQuantitySerializer.serialize(changeQuantity));
    return request.send(this.requestCtx, ChangePreviewSerializer.parse, requestOptions);
  }
}
