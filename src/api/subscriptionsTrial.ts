// this file is @generated

import { type ExtendTrial, ExtendTrialSerializer } from "../models/extendTrial.js";
import { type Subscription, SubscriptionSerializer } from "../models/subscription.js";
import {
  type TrialEndPreview,
  TrialEndPreviewSerializer,
} from "../models/trialEndPreview.js";
import type { APIPromise } from "../apiPromise.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `end`. */
export interface SubscriptionsTrialEndOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey: string;
}

/** The query and header parameters of `extend`. */
export interface SubscriptionsTrialExtendOptions {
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
 * The subscriptions trial operations, reached through the client's `subscriptions.trial`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class SubscriptionsTrial {
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /**
   * End a subscription's trial now
   *
   * The trial ends today and its end action applies now: a converting trial starts billing today,
   * its opening invoice issued; one cancelling at its end ends the subscription today; one
   * switching plan switches today; one awaiting a decision converts. An `Idempotency-Key` is
   * required.
   */
  public end(
    idOrExternalId: string,
    options: SubscriptionsTrialEndOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Subscription> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/subscriptions/{id_or_external_id}/trial/end"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setHeaderParam("Idempotency-Key", options.idempotencyKey);
    return request.send(this.requestCtx, SubscriptionSerializer.parse, requestOptions);
  }

  /**
   * Preview ending a subscription's trial now
   *
   * What `POST …/trial/end` would do today, nothing written: how the trial ends, the invoice it
   * issues (the opening invoice of a conversion, priced as the checkout prices it), and the
   * subscription it leaves.
   */
  public previewEnd(
    idOrExternalId: string,
    requestOptions?: RequestOptions
  ): APIPromise<TrialEndPreview> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/subscriptions/{id_or_external_id}/trial/end/preview"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    return request.send(this.requestCtx, TrialEndPreviewSerializer.parse, requestOptions);
  }

  /**
   * Extend a subscription's trial
   *
   * Its end moves later, to `end_date` or by `days`, and what follows it with it: a trial cancelling
   * at its end cancels on the new one, a trial switching plan switches then, billing starts on the
   * new end. A trial awaiting a decision is extended from today. Refused while other changes are
   * scheduled from its current end.
   */
  public extend(
    idOrExternalId: string,
    extendTrial: ExtendTrial,
    options?: SubscriptionsTrialExtendOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Subscription> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/subscriptions/{id_or_external_id}/trial/extend"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    request.setBody(ExtendTrialSerializer.serialize(extendTrial));
    return request.send(this.requestCtx, SubscriptionSerializer.parse, requestOptions);
  }
}
