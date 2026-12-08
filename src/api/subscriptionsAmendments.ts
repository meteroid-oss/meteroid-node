// this file is @generated

import {
  type AmendSubscription,
  AmendSubscriptionSerializer,
} from "../models/amendSubscription.js";
import { type ChangePreview, ChangePreviewSerializer } from "../models/changePreview.js";
import { type ChangeResult, ChangeResultSerializer } from "../models/changeResult.js";
import type { APIPromise } from "../apiPromise.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `create`. */
export interface SubscriptionsAmendmentsCreateOptions {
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
 * The subscriptions amendments operations, reached through the client's `subscriptions.amendments`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class SubscriptionsAmendments {
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /**
   * Amend a subscription
   *
   * Changes its charges and add-ons without changing its plan: charges added (each with one price
   * in the subscription's currency), repriced (`edit`) or removed by product code; add-ons added,
   * held at another quantity or removed by code. `immediate` (prorated) or at `period_end`. An
   * immediate change's adjustment invoice carries no coupon: coupons discount period invoices only.
   * An `Idempotency-Key` is required.
   */
  public create(
    idOrExternalId: string,
    amendSubscription: AmendSubscription,
    options: SubscriptionsAmendmentsCreateOptions,
    requestOptions?: RequestOptions
  ): APIPromise<ChangeResult> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/subscriptions/{id_or_external_id}/amendments"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setHeaderParam("Idempotency-Key", options.idempotencyKey);
    request.setBody(AmendSubscriptionSerializer.serialize(amendSubscription));
    return request.send(this.requestCtx, ChangeResultSerializer.parse, requestOptions);
  }

  /**
   * Preview an amendment
   *
   * What changing the subscription's charges and add-ons would bill and leave, nothing written:
   * the documents it issues and the subscription after it. `when` is required, `immediate` or
   * `period_end`. A charge selling credit is refused (`403 feature_not_available`) unless the
   * organization's plan includes credit pricing. No `Idempotency-Key` is taken.
   */
  public preview(
    idOrExternalId: string,
    amendSubscription: AmendSubscription,
    requestOptions?: RequestOptions
  ): APIPromise<ChangePreview> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/subscriptions/{id_or_external_id}/amendments/preview"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setBody(AmendSubscriptionSerializer.serialize(amendSubscription));
    return request.send(this.requestCtx, ChangePreviewSerializer.parse, requestOptions);
  }
}
