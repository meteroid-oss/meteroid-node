// this file is @generated

import { type ChangePlan, ChangePlanSerializer } from "../models/changePlan.js";
import { type ChangePreview, ChangePreviewSerializer } from "../models/changePreview.js";
import { type ChangeResult, ChangeResultSerializer } from "../models/changeResult.js";
import type { APIPromise } from "../apiPromise.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `create`. */
export interface SubscriptionsPlanChangeCreateOptions {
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
 * The subscriptions plan change operations, reached through the client's `subscriptions.planChange`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class SubscriptionsPlanChange {
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /**
   * Change the plan
   *
   * Moves the subscription to another plan, option or version. Seat counts and levels on the new
   * plan default to those held. An `Idempotency-Key` is required. Which `when` each direction takes:
   *
   * - `upgrade` or `lateral`: `immediate` (prorated) or `period_end`.
   * - `downgrade` (any fixed fee, credit pack or billing period lower or dropped, or a plan billing
   *   nothing): `period_end` only; `immediate` answers 422 `when_refused`. From a plan billing
   *   nothing to one that bills is always an `upgrade`.
   * - Under a minimum commitment, any direction: `period_end` only.
   * - On a given date: a phase from that date (`POST …/timeline`, Enterprise), not a `when`.
   *
   * The preview answers the `direction` before the change is sent.
   *
   * With `checkout`, an immediate upgrade the customer can pay online is sold at a checkout: the
   * answer is `checkout_required` with the checkout's `url`, and the change is made once paid.
   */
  public create(
    idOrExternalId: string,
    changePlan: ChangePlan,
    options: SubscriptionsPlanChangeCreateOptions,
    requestOptions?: RequestOptions
  ): APIPromise<ChangeResult> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/subscriptions/{id_or_external_id}/plan-change"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setHeaderParam("Idempotency-Key", options.idempotencyKey);
    request.setBody(ChangePlanSerializer.serialize(changePlan));
    return request.send(this.requestCtx, ChangeResultSerializer.parse, requestOptions);
  }

  /**
   * Preview a plan change
   *
   * What moving to another plan (or option, or version) would bill and leave, nothing written.
   * `direction` and `when` read as on `change_plan`: a downgrade is `period_end` only.
   */
  public preview(
    idOrExternalId: string,
    changePlan: ChangePlan,
    requestOptions?: RequestOptions
  ): APIPromise<ChangePreview> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/subscriptions/{id_or_external_id}/plan-change/preview"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setBody(ChangePlanSerializer.serialize(changePlan));
    return request.send(this.requestCtx, ChangePreviewSerializer.parse, requestOptions);
  }
}
