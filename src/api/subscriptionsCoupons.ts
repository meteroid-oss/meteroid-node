// this file is @generated

import { type RedeemCoupon, RedeemCouponSerializer } from "../models/redeemCoupon.js";
import { type Subscription, SubscriptionSerializer } from "../models/subscription.js";
import type { APIPromise } from "../apiPromise.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `redeem`. */
export interface SubscriptionsCouponsRedeemOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey: string;
}

/** The query and header parameters of `end`. */
export interface SubscriptionsCouponsEndOptions {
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
 * The subscriptions coupons operations, reached through the client's `subscriptions.coupons`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class SubscriptionsCoupons {
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /**
   * Redeem a coupon on a subscription
   *
   * Plan feature.
   *
   * Redeems a coupon's code on a running subscription (active or in its trial, no cancellation or
   * plan change pending) now, with every check a code takes: its own discount, or the offer it
   * gives, from today, discounts from the next period. Counted on the coupon.
   */
  public redeem(
    idOrExternalId: string,
    redeemCoupon: RedeemCoupon,
    options: SubscriptionsCouponsRedeemOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Subscription> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/subscriptions/{id_or_external_id}/coupons"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setHeaderParam("Idempotency-Key", options.idempotencyKey);
    request.setBody(RedeemCouponSerializer.serialize(redeemCoupon));
    return request.send(this.requestCtx, SubscriptionSerializer.parse, requestOptions);
  }

  /**
   * End a coupon's redemption on a subscription
   *
   * Ends what the code redeemed on the subscription gives, now: its own discount (and its funded
   * credit), or every grant of the offer it gave, as ending each grant does. `{coupon}` is the
   * coupon's id or its code, as the subscription's `coupons` list it.
   */
  public end(
    idOrExternalId: string,
    coupon: string,
    options?: SubscriptionsCouponsEndOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Subscription> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/subscriptions/{id_or_external_id}/coupons/{coupon}/end"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setPathParam("coupon", coupon);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(this.requestCtx, SubscriptionSerializer.parse, requestOptions);
  }
}
