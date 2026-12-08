// this file is @generated

import { type CreateOffer, CreateOfferSerializer } from "../models/createOffer.js";
import { type Offer, OfferSerializer } from "../models/offer.js";
import { type OfferList, OfferListSerializer } from "../models/offerList.js";
import type { Order } from "../models/order.js";
import { type UpdateOffer, UpdateOfferSerializer } from "../models/updateOffer.js";
import type { APIPromise } from "../apiPromise.js";
import { PagePromise } from "../pagination.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `list`. */
export interface OffersListOptions {
  /** Archived offers too; false by default. */
  includeArchived?: boolean | undefined;
  /** How many items, 1 to 100; 20 by default. */
  limit?: number | undefined;
  /** The `next_cursor` of the previous page; omit it for the first page. Send it back as is, with the same filters and `order`: pages never repeat or skip an item as the list changes. A cursor from another list is refused (`422 validation_failed`, `invalid` at `after`). */
  after?: string | undefined;
  /** `desc`, newest first (the default), or `asc`, oldest first. */
  order?: Order | undefined;
}

/** The query and header parameters of `create`. */
export interface OffersCreateOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey?: string | undefined;
}

/** The query and header parameters of `archive`. */
export interface OffersArchiveOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey?: string | undefined;
}

/** The query and header parameters of `unarchive`. */
export interface OffersUnarchiveOptions {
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
 * The offers operations, reached through the client's `offers`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class Offers {
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /**
   * List offers
   *
   * Plan feature.
   *
   * The catalog's offers, newest first unless `order=asc`. A plan's own start offer is not
   * listed.
   *
   * Await it for the first page: the response body, its properties read on the page, with
   * `items`, `hasNextPage()`, `getNextPage()` and `iterPages()`. Or iterate it with `for await`
   * over every item of every page, fetched on demand.
   */
  public list(
    options?: OffersListOptions,
    requestOptions?: RequestOptions
  ): PagePromise<OfferList, Offer> {
    return new PagePromise<OfferList, Offer>(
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
    options?: OffersListOptions,
    requestOptions?: RequestOptions
  ): APIPromise<OfferList> {
    const request = new MeteroidRequest("GET", "/api/v2/offers");

    request.setQueryParam("include_archived", options?.includeArchived);
    request.setQueryParam("limit", options?.limit);
    request.setQueryParam("after", options?.after);
    request.setQueryParam("order", options?.order);
    return request.send(this.requestCtx, OfferListSerializer.parse, requestOptions);
  }

  /**
   * Create an offer
   *
   * Plan feature.
   *
   * A catalog offer: a trial, grants or both, given at a subscription's creation (`offer`), as a
   * plan's start offer, by a coupon's code or to a running subscription.
   */
  public create(
    createOffer: CreateOffer,
    options?: OffersCreateOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Offer> {
    const request = new MeteroidRequest("POST", "/api/v2/offers");

    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    request.setBody(CreateOfferSerializer.serialize(createOffer));
    return request.send(this.requestCtx, OfferSerializer.parse, requestOptions);
  }

  /**
   * Get an offer
   *
   * Plan feature.
   *
   * A catalog offer, or a plan's or a discount coupon's own (`catalog: false`).
   */
  public retrieve(idOrCode: string, requestOptions?: RequestOptions): APIPromise<Offer> {
    const request = new MeteroidRequest("GET", "/api/v2/offers/{id_or_code}");

    request.setPathParam("id_or_code", idOrCode);
    return request.send(this.requestCtx, OfferSerializer.parse, requestOptions);
  }

  /**
   * Update an offer
   *
   * Plan feature.
   *
   * A merge patch of a catalog offer; `grants` sent replaces them all. Subscriptions given it keep
   * what they were given; those given it later get the new terms. A plan's own start offer is
   * edited on its plan.
   */
  public update(
    idOrCode: string,
    updateOffer: UpdateOffer,
    requestOptions?: RequestOptions
  ): APIPromise<Offer> {
    const request = new MeteroidRequest("PATCH", "/api/v2/offers/{id_or_code}");

    request.setPathParam("id_or_code", idOrCode);
    request.setBody(UpdateOfferSerializer.serialize(updateOffer));
    return request.send(this.requestCtx, OfferSerializer.parse, requestOptions);
  }

  /**
   * Archive an offer
   *
   * Plan feature.
   *
   * It is given no more, nor any plan's start offer (those plans then have none); its coupons'
   * codes are refused until it is unarchived; subscriptions given it keep what they were given.
   */
  public archive(
    idOrCode: string,
    options?: OffersArchiveOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Offer> {
    const request = new MeteroidRequest("POST", "/api/v2/offers/{id_or_code}/archive");

    request.setPathParam("id_or_code", idOrCode);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(this.requestCtx, OfferSerializer.parse, requestOptions);
  }

  /**
   * Unarchive an offer
   *
   * Plan feature.
   *
   * It is given again and its coupons' codes redeem it again; plans that named it before it was
   * archived do not name it again.
   */
  public unarchive(
    idOrCode: string,
    options?: OffersUnarchiveOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Offer> {
    const request = new MeteroidRequest("POST", "/api/v2/offers/{id_or_code}/unarchive");

    request.setPathParam("id_or_code", idOrCode);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(this.requestCtx, OfferSerializer.parse, requestOptions);
  }
}
