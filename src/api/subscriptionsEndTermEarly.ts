// this file is @generated

import { type ChangePreview, ChangePreviewSerializer } from "../models/changePreview.js";
import { type ChangeResult, ChangeResultSerializer } from "../models/changeResult.js";
import {
  type EndTermEarlyInput,
  EndTermEarlyInputSerializer,
} from "../models/endTermEarlyInput.js";
import type { APIPromise } from "../apiPromise.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `create`. */
export interface SubscriptionsEndTermEarlyCreateOptions {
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
 * The subscriptions end term early operations, reached through the client's `subscriptions.endTermEarly`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class SubscriptionsEndTermEarly {
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /**
   * End a term early
   *
   * Plan feature.
   *
   * Cancels the subscription on a date its contract term does not let it end yet, giving the
   * reason. A term with an early-termination fee bills it on the final invoice, unless
   * `waive_charges`. Refused when the term lets the subscription end then (`422`): cancel it with
   * `POST …/cancel`. An `Idempotency-Key` is required.
   */
  public create(
    idOrExternalId: string,
    endTermEarlyInput: EndTermEarlyInput,
    options?: SubscriptionsEndTermEarlyCreateOptions,
    requestOptions?: RequestOptions
  ): APIPromise<ChangeResult> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/subscriptions/{id_or_external_id}/end-term-early"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    request.setBody(EndTermEarlyInputSerializer.serialize(endTermEarlyInput));
    return request.send(this.requestCtx, ChangeResultSerializer.parse, requestOptions);
  }

  /**
   * Preview ending a term early
   *
   * Plan feature.
   *
   * What `POST …/end-term-early` would issue, as `POST …/cancel/preview` reads a cancellation:
   * the final invoice and credit note, and what ending the term early bills (`early_termination`).
   */
  public preview(
    idOrExternalId: string,
    endTermEarlyInput: EndTermEarlyInput,
    requestOptions?: RequestOptions
  ): APIPromise<ChangePreview> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/subscriptions/{id_or_external_id}/end-term-early/preview"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setBody(EndTermEarlyInputSerializer.serialize(endTermEarlyInput));
    return request.send(this.requestCtx, ChangePreviewSerializer.parse, requestOptions);
  }
}
