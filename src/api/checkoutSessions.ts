// this file is @generated

import {
  type CheckoutSession,
  CheckoutSessionSerializer,
} from "../models/checkoutSession.js";
import {
  type CheckoutSessionList,
  CheckoutSessionListSerializer,
} from "../models/checkoutSessionList.js";
import type { CheckoutStatus } from "../models/checkoutStatus.js";
import {
  type CreateCheckoutSession,
  CreateCheckoutSessionSerializer,
} from "../models/createCheckoutSession.js";
import type { Order } from "../models/order.js";
import type { APIPromise } from "../apiPromise.js";
import { PagePromise } from "../pagination.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `list`. */
export interface CheckoutSessionsListOptions {
  /** How many items, 1 to 100; 20 by default. */
  limit?: number | undefined;
  /** The `next_cursor` of the previous page; omit it for the first page. Send it back as is, with the same filters and `order`: pages never repeat or skip an item as the list changes. A cursor from another list is refused (`422 validation_failed`, `invalid` at `after`). */
  after?: string | undefined;
  /** `desc`, newest first (the default), or `asc`, oldest first. */
  order?: Order | undefined;
  /** The customer's id, or its external id. */
  customer?: string | undefined;
  /**
   * Only the sessions of this subscription, by id or external id: the one an `on_checkout`
   * subscription was created with, or one that created it.
   */
  subscription?: string | undefined;
  /**
   * Only the sessions in one of these statuses: repeat the parameter for several
   * (`?status=created&status=awaiting_payment`).
   */
  status?: CheckoutStatus[] | undefined;
}

/** The query and header parameters of `create`. */
export interface CheckoutSessionsCreateOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey?: string | undefined;
}

/** The query and header parameters of `cancel`. */
export interface CheckoutSessionsCancelOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey?: string | undefined;
}

/** The query and header parameters of `complete`. */
export interface CheckoutSessionsCompleteOptions {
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
 * The checkout sessions operations, reached through the client's `checkoutSessions`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class CheckoutSessions {
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /**
   * List checkout sessions
   *
   * The tenant's plan checkouts, newest first unless `order=asc`, paged by cursor, without their
   * page (`url`, read on a single one). Top-up checkouts are not listed.
   *
   * Await it for the first page: the response body, its properties read on the page, with
   * `items`, `hasNextPage()`, `getNextPage()` and `iterPages()`. Or iterate it with `for await`
   * over every item of every page, fetched on demand.
   */
  public list(
    options?: CheckoutSessionsListOptions,
    requestOptions?: RequestOptions
  ): PagePromise<CheckoutSessionList, CheckoutSession> {
    return new PagePromise<CheckoutSessionList, CheckoutSession>(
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
    options?: CheckoutSessionsListOptions,
    requestOptions?: RequestOptions
  ): APIPromise<CheckoutSessionList> {
    const request = new MeteroidRequest("GET", "/api/v2/checkout-sessions");

    request.setQueryParam("limit", options?.limit);
    request.setQueryParam("after", options?.after);
    request.setQueryParam("order", options?.order);
    request.setQueryParam("customer", options?.customer);
    request.setQueryParam("subscription", options?.subscription);
    request.setExplodedQueryParam("status", options?.status);
    return request.send(
      this.requestCtx,
      CheckoutSessionListSerializer.parse,
      requestOptions
    );
  }

  /**
   * Create a checkout session
   *
   * A hosted checkout of a plan for a customer, checked as `POST /subscriptions` checks a
   * subscription. The customer pays on `url`, which creates the subscription. Expires in an hour
   * unless `expires_in_hours` says otherwise.
   */
  public create(
    createCheckoutSession: CreateCheckoutSession,
    options?: CheckoutSessionsCreateOptions,
    requestOptions?: RequestOptions
  ): APIPromise<CheckoutSession> {
    const request = new MeteroidRequest("POST", "/api/v2/checkout-sessions");

    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    request.setBody(CreateCheckoutSessionSerializer.serialize(createCheckoutSession));
    return request.send(this.requestCtx, CheckoutSessionSerializer.parse, requestOptions);
  }

  /**
   * Get a checkout session
   *
   * With its hosted page while the customer can pay.
   */
  public retrieve(
    id: string,
    requestOptions?: RequestOptions
  ): APIPromise<CheckoutSession> {
    const request = new MeteroidRequest("GET", "/api/v2/checkout-sessions/{id}");

    request.setPathParam("id", id);
    return request.send(this.requestCtx, CheckoutSessionSerializer.parse, requestOptions);
  }

  /**
   * Cancel a checkout session
   *
   * Only while the customer has not paid (`created` or `awaiting_payment`); its page then
   * refuses the payment.
   */
  public cancel(
    id: string,
    options?: CheckoutSessionsCancelOptions,
    requestOptions?: RequestOptions
  ): APIPromise<CheckoutSession> {
    const request = new MeteroidRequest("POST", "/api/v2/checkout-sessions/{id}/cancel");

    request.setPathParam("id", id);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(this.requestCtx, CheckoutSessionSerializer.parse, requestOptions);
  }

  /**
   * Complete a checkout on the test gateway
   *
   * Pays a checkout as its hosted page would, with a new test card that succeeds, for the amount
   * the page shows: what the customer's payment does follows, its subscription created
   * (`on_checkout`: activated), its plan changed or its add-ons bought. For tests and server-side
   * integrations on a test instance: only a checkout whose customer pays by card on the test
   * gateway is completed this way.
   */
  public complete(
    id: string,
    options?: CheckoutSessionsCompleteOptions,
    requestOptions?: RequestOptions
  ): APIPromise<CheckoutSession> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/checkout-sessions/{id}/complete"
    );

    request.setPathParam("id", id);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(this.requestCtx, CheckoutSessionSerializer.parse, requestOptions);
  }
}
