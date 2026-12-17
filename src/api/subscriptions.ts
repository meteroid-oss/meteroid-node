// this file is @generated

import { type ApplyOffer, ApplyOfferSerializer } from "../models/applyOffer.js";
import {
  type CancelSubscription,
  CancelSubscriptionSerializer,
} from "../models/cancelSubscription.js";
import { type ChangePreview, ChangePreviewSerializer } from "../models/changePreview.js";
import { type ChangeResult, ChangeResultSerializer } from "../models/changeResult.js";
import {
  type CreateSubscription,
  CreateSubscriptionSerializer,
} from "../models/createSubscription.js";
import type { Order } from "../models/order.js";
import { type Subscription, SubscriptionSerializer } from "../models/subscription.js";
import {
  type SubscriptionList,
  SubscriptionListSerializer,
} from "../models/subscriptionList.js";
import type { SubscriptionStatus } from "../models/subscriptionStatus.js";
import type { SubscriptionSummary } from "../models/subscriptionSummary.js";
import type { TrialListParam } from "../models/trialListParam.js";
import {
  type UpcomingInvoice,
  UpcomingInvoiceSerializer,
} from "../models/upcomingInvoice.js";
import {
  type UpdateSubscription,
  UpdateSubscriptionSerializer,
} from "../models/updateSubscription.js";
import { SubscriptionsAmendments } from "./subscriptionsAmendments.js";
import { SubscriptionsCoupons } from "./subscriptionsCoupons.js";
import { SubscriptionsEndTermEarly } from "./subscriptionsEndTermEarly.js";
import { SubscriptionsLevels } from "./subscriptionsLevels.js";
import { SubscriptionsPlanChange } from "./subscriptionsPlanChange.js";
import { SubscriptionsQuantities } from "./subscriptionsQuantities.js";
import { SubscriptionsScheduledChanges } from "./subscriptionsScheduledChanges.js";
import { SubscriptionsTimeline } from "./subscriptionsTimeline.js";
import { SubscriptionsTrial } from "./subscriptionsTrial.js";
import type { APIPromise } from "../apiPromise.js";
import { PagePromise } from "../pagination.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `list`. */
export interface SubscriptionsListOptions {
  /** Only this customer's: its id or external id. */
  customer?: string | undefined;
  /** Only those on this plan, by code or id. */
  plan?: string | undefined;
  /**
   * Only those in one of these statuses: repeat the parameter for several
   * (`?status=active&status=trial_active`).
   */
  status?: SubscriptionStatus[] | undefined;
  /**
   * Only those changed after this moment (RFC 3339), to sync changes since a last read. A
   * change can commit under a time earlier than one already read: ask from the latest
   * `updated_at` read minus 5 minutes, and skip what reads again unchanged.
   */
  updatedAfter?: Date | undefined;
  /** Only those created after this moment (RFC 3339). */
  createdAfter?: Date | undefined;
  /** Only those created before this moment (RFC 3339). */
  createdBefore?: Date | undefined;
  /**
   * Only those whose trial is ending (running, ending within `trial_ends_within_days`),
   * awaiting a decision or awaiting payment.
   */
  trial?: TrialListParam | undefined;
  /** With `trial=ending`: within this many days from today, 1 to 3650; 7 by default. */
  trialEndsWithinDays?: number | undefined;
  /** How many items, 1 to 100; 20 by default. */
  limit?: number | undefined;
  /** The `next_cursor` of the previous page; omit it for the first page. Send it back as is, with the same filters and `order`: pages never repeat or skip an item as the list changes. A cursor from another list is refused (`422 validation_failed`, `invalid` at `after`). */
  after?: string | undefined;
  /** `desc`, newest first (the default), or `asc`, oldest first. */
  order?: Order | undefined;
}

/** The query and header parameters of `create`. */
export interface SubscriptionsCreateOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey: string;
}

/** The query and header parameters of `activate`. */
export interface SubscriptionsActivateOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey: string;
}

/** The query and header parameters of `cancel`. */
export interface SubscriptionsCancelOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey: string;
}

/** The query and header parameters of `revokeCancellation`. */
export interface SubscriptionsRevokeCancellationOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey?: string | undefined;
}

/** The query and header parameters of `endGrant`. */
export interface SubscriptionsEndGrantOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey?: string | undefined;
}

/** The query and header parameters of `applyOffer`. */
export interface SubscriptionsApplyOfferOptions {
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
 * The subscriptions operations, reached through the client's `subscriptions`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class Subscriptions {
  private _amendments?: SubscriptionsAmendments;
  private _coupons?: SubscriptionsCoupons;
  private _endTermEarly?: SubscriptionsEndTermEarly;
  private _levels?: SubscriptionsLevels;
  private _planChange?: SubscriptionsPlanChange;
  private _quantities?: SubscriptionsQuantities;
  private _scheduledChanges?: SubscriptionsScheduledChanges;
  private _timeline?: SubscriptionsTimeline;
  private _trial?: SubscriptionsTrial;
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /** The amendments operations. */
  public get amendments(): SubscriptionsAmendments {
    this._amendments ??= new SubscriptionsAmendments(this.requestCtx);
    return this._amendments;
  }

  /** The coupons operations. */
  public get coupons(): SubscriptionsCoupons {
    this._coupons ??= new SubscriptionsCoupons(this.requestCtx);
    return this._coupons;
  }

  /** The end term early operations. */
  public get endTermEarly(): SubscriptionsEndTermEarly {
    this._endTermEarly ??= new SubscriptionsEndTermEarly(this.requestCtx);
    return this._endTermEarly;
  }

  /** The levels operations. */
  public get levels(): SubscriptionsLevels {
    this._levels ??= new SubscriptionsLevels(this.requestCtx);
    return this._levels;
  }

  /** The plan change operations. */
  public get planChange(): SubscriptionsPlanChange {
    this._planChange ??= new SubscriptionsPlanChange(this.requestCtx);
    return this._planChange;
  }

  /** The quantities operations. */
  public get quantities(): SubscriptionsQuantities {
    this._quantities ??= new SubscriptionsQuantities(this.requestCtx);
    return this._quantities;
  }

  /** The scheduled changes operations. */
  public get scheduledChanges(): SubscriptionsScheduledChanges {
    this._scheduledChanges ??= new SubscriptionsScheduledChanges(this.requestCtx);
    return this._scheduledChanges;
  }

  /** The timeline operations. */
  public get timeline(): SubscriptionsTimeline {
    this._timeline ??= new SubscriptionsTimeline(this.requestCtx);
    return this._timeline;
  }

  /** The trial operations. */
  public get trial(): SubscriptionsTrial {
    this._trial ??= new SubscriptionsTrial(this.requestCtx);
    return this._trial;
  }

  /**
   * List subscriptions
   *
   * The tenant's subscriptions, newest first unless `order=asc`, paged by cursor, without what is
   * read on a single one (charges, quantities, add-ons, coupons, schedule).
   *
   * Await it for the first page: the response body, its properties read on the page, with
   * `items`, `hasNextPage()`, `getNextPage()` and `iterPages()`. Or iterate it with `for await`
   * over every item of every page, fetched on demand.
   */
  public list(
    options?: SubscriptionsListOptions,
    requestOptions?: RequestOptions
  ): PagePromise<SubscriptionList, SubscriptionSummary> {
    return new PagePromise<SubscriptionList, SubscriptionSummary>(
      {
        style: "cursor",
        items: (page) => page.data,
        hasMore: (page) => page.hasMore,
        nextCursor: (page) => page.nextCursor,
        fetch: (cursor) =>
          this.#list(
            cursor === undefined ? options : { ...options, after: cursor },
            requestOptions
          ),
      },
      options?.after
    );
  }

  #list(
    options?: SubscriptionsListOptions,
    requestOptions?: RequestOptions
  ): APIPromise<SubscriptionList> {
    const request = new MeteroidRequest("GET", "/api/v2/subscriptions");

    request.setQueryParam("customer", options?.customer);
    request.setQueryParam("plan", options?.plan);
    request.setExplodedQueryParam("status", options?.status);
    request.setQueryParam("updated_after", options?.updatedAfter);
    request.setQueryParam("created_after", options?.createdAfter);
    request.setQueryParam("created_before", options?.createdBefore);
    request.setQueryParam("trial", options?.trial);
    request.setQueryParam("trial_ends_within_days", options?.trialEndsWithinDays);
    request.setQueryParam("limit", options?.limit);
    request.setQueryParam("after", options?.after);
    request.setQueryParam("order", options?.order);
    return request.send(
      this.requestCtx,
      SubscriptionListSerializer.parse,
      requestOptions
    );
  }

  /**
   * Create a subscription
   *
   * Puts a customer on a plan. It is sold in the customer's currency when the plan sells it, else
   * in the plan's; a `currency` sent must match. A refused offer or coupon answers its code
   * (`already_redeemed`, `not_redeemable`, `not_eligible`, `not_applicable`…) at `/offer` or
   * `/coupons/*`. A retry with the same `Idempotency-Key` never creates a second subscription.
   */
  public create(
    createSubscription: CreateSubscription,
    options: SubscriptionsCreateOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Subscription> {
    const request = new MeteroidRequest("POST", "/api/v2/subscriptions");

    request.setHeaderParam("Idempotency-Key", options.idempotencyKey);
    request.setBody(CreateSubscriptionSerializer.serialize(createSubscription));
    return request.send(this.requestCtx, SubscriptionSerializer.parse, requestOptions);
  }

  /**
   * Get a subscription
   *
   * By id, or by the external id it was created with.
   */
  public retrieve(
    idOrExternalId: string,
    requestOptions?: RequestOptions
  ): APIPromise<Subscription> {
    const request = new MeteroidRequest(
      "GET",
      "/api/v2/subscriptions/{id_or_external_id}"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    return request.send(this.requestCtx, SubscriptionSerializer.parse, requestOptions);
  }

  /**
   * Update a subscription
   *
   * A JSON merge patch: a field left out is unchanged, `null` clears it. `custom_properties`
   * merge; `entitlement_overrides` is replaced whole; the resource changes only before
   * activation. An end date inside a billed period is a cancellation on that date. A refused
   * patch changes nothing. Change the plan, charges and seats through the change endpoints.
   */
  public update(
    idOrExternalId: string,
    updateSubscription: UpdateSubscription,
    requestOptions?: RequestOptions
  ): APIPromise<Subscription> {
    const request = new MeteroidRequest(
      "PATCH",
      "/api/v2/subscriptions/{id_or_external_id}"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setBody(UpdateSubscriptionSerializer.serialize(updateSubscription));
    return request.send(this.requestCtx, SubscriptionSerializer.parse, requestOptions);
  }

  /**
   * Activate a subscription
   *
   * Starts a subscription created with `activation: manual`, as its start date would have: it
   * opens its first period and bills it, unless a free trial defers billing to the trial's end.
   * The change result names the invoice issued, if any. An `Idempotency-Key` is required.
   */
  public activate(
    idOrExternalId: string,
    options: SubscriptionsActivateOptions,
    requestOptions?: RequestOptions
  ): APIPromise<ChangeResult> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/subscriptions/{id_or_external_id}/activate"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setHeaderParam("Idempotency-Key", options.idempotencyKey);
    return request.send(this.requestCtx, ChangeResultSerializer.parse, requestOptions);
  }

  /**
   * Cancel a subscription
   *
   * `immediate` (the period settles through now), at `period_end`, or on a `date` (today or
   * later, not after the subscription's end). An immediate cancellation answers the final invoice
   * and its credit note. A new cancellation replaces a scheduled one; `POST …/cancel/revoke`
   * revokes it. An ended subscription is refused (`409`). Dated before the day its contract term
   * lets it end, a lock-in refuses it (`409`); a term
   * with an early-termination fee bills it on the final invoice and keeps the period billed in
   * advance.
   */
  public cancel(
    idOrExternalId: string,
    cancelSubscription: CancelSubscription,
    options: SubscriptionsCancelOptions,
    requestOptions?: RequestOptions
  ): APIPromise<ChangeResult> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/subscriptions/{id_or_external_id}/cancel"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setHeaderParam("Idempotency-Key", options.idempotencyKey);
    request.setBody(CancelSubscriptionSerializer.serialize(cancelSubscription));
    return request.send(this.requestCtx, ChangeResultSerializer.parse, requestOptions);
  }

  /**
   * Preview a cancellation
   *
   * When the cancellation would take effect, and what it would issue: the invoice settling the
   * period it ends (what was consumed until then) and the credit note giving back the time billed
   * in advance after it, each as the facts with the ending laid over them price it. One that
   * cannot be priced is left out and named in `missing` (`incomplete: true`). A cancellation
   * ending its contract term early reads what that bills (`early_termination`), its fee and the
   * milestones it bills on the final invoice.
   */
  public previewCancellation(
    idOrExternalId: string,
    cancelSubscription: CancelSubscription,
    requestOptions?: RequestOptions
  ): APIPromise<ChangePreview> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/subscriptions/{id_or_external_id}/cancel/preview"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setBody(CancelSubscriptionSerializer.serialize(cancelSubscription));
    return request.send(this.requestCtx, ChangePreviewSerializer.parse, requestOptions);
  }

  /**
   * Revoke a cancellation
   *
   * Withdraws the cancellation waiting for its date: the subscription renews again. The same as
   * `DELETE …/scheduled-changes/{id}` with the cancellation's id, without listing them first.
   */
  public revokeCancellation(
    idOrExternalId: string,
    options?: SubscriptionsRevokeCancellationOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Subscription> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/subscriptions/{id_or_external_id}/cancel/revoke"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(this.requestCtx, SubscriptionSerializer.parse, requestOptions);
  }

  /**
   * End a subscription's grant
   *
   * Ends one grant of the subscription's offer now:
   * - a discount stops applying to invoices finalized from now; issued ones keep it;
   * - credit ends, the rest lapsing as at expiry;
   * - an entitlement or a dated add-on's free window ends today.
   *
   * Sends `offer.grant_ended` once, reason `revoked`. On a subscription not started, a grant that
   * applied nothing yet is refused (`not_applicable`): cancel the subscription instead.
   */
  public endGrant(
    idOrExternalId: string,
    id: string,
    options?: SubscriptionsEndGrantOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Subscription> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/subscriptions/{id_or_external_id}/grants/{id}/end"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setPathParam("id", id);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(this.requestCtx, SubscriptionSerializer.parse, requestOptions);
  }

  /**
   * Apply an offer to a subscription
   *
   * Plan feature.
   *
   * Gives a running subscription (active or in its trial, no cancellation or plan change pending)
   * a catalog offer's grants now: from today, its discounts from the next period, the period in
   * course billed as it is. Refused for an offer with a trial, one the subscription has, one the
   * customer was already given, or discounts that would start after the subscription's end.
   */
  public applyOffer(
    idOrExternalId: string,
    applyOffer: ApplyOffer,
    options: SubscriptionsApplyOfferOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Subscription> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/subscriptions/{id_or_external_id}/offers"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setHeaderParam("Idempotency-Key", options.idempotencyKey);
    request.setBody(ApplyOfferSerializer.serialize(applyOffer));
    return request.send(this.requestCtx, SubscriptionSerializer.parse, requestOptions);
  }

  /**
   * Get a subscription's upcoming invoice
   *
   * The next invoice as it would be issued today; nothing is written. It holds the next period's
   * fixed charges, this period's usage so far, discounts, tax and any scheduled change. Applied
   * credit is an estimate. For where usage is heading, read the subscription's usage
   * (`projected_costs`). Counts towards the usage reads' rate limit.
   */
  public retrieveUpcomingInvoice(
    idOrExternalId: string,
    requestOptions?: RequestOptions
  ): APIPromise<UpcomingInvoice> {
    const request = new MeteroidRequest(
      "GET",
      "/api/v2/subscriptions/{id_or_external_id}/upcoming-invoice"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    return request.send(this.requestCtx, UpcomingInvoiceSerializer.parse, requestOptions);
  }
}
