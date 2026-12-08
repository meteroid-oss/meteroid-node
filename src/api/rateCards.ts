// this file is @generated

import {
  type CreateRateCard,
  CreateRateCardSerializer,
} from "../models/createRateCard.js";
import type { Order } from "../models/order.js";
import { type RateCard, RateCardSerializer } from "../models/rateCard.js";
import type { RateCardChange } from "../models/rateCardChange.js";
import {
  type RateCardChangeList,
  RateCardChangeListSerializer,
} from "../models/rateCardChangeList.js";
import { type RateCardList, RateCardListSerializer } from "../models/rateCardList.js";
import type { RateCardSummary } from "../models/rateCardSummary.js";
import { type RatesSet, RatesSetSerializer } from "../models/ratesSet.js";
import { type SetRates, SetRatesSerializer } from "../models/setRates.js";
import {
  type UpdateRateCard,
  UpdateRateCardSerializer,
} from "../models/updateRateCard.js";
import type { APIPromise } from "../apiPromise.js";
import { PagePromise } from "../pagination.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `list`. */
export interface RateCardsListOptions {
  /** Only the cards rating this metric, by code or id. */
  metric?: string | undefined;
  /** Archived cards too. */
  includeArchived?: boolean | undefined;
  /** How many items, 1 to 100; 20 by default. */
  limit?: number | undefined;
  /** The `next_cursor` of the previous page; omit it for the first page. Send it back as is, with the same filters and `order`: pages never repeat or skip an item as the list changes. A cursor from another list is refused (`422 validation_failed`, `invalid` at `after`). */
  after?: string | undefined;
  /** `desc`, newest first (the default), or `asc`, oldest first. */
  order?: Order | undefined;
}

/** The query and header parameters of `create`. */
export interface RateCardsCreateOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey?: string | undefined;
}

/** The query and header parameters of `retrieve`. */
export interface RateCardsRetrieveOptions {
  /** The day the rates are read on; today when left out. */
  at?: string | undefined;
}

/** The query and header parameters of `archive`. */
export interface RateCardsArchiveOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey?: string | undefined;
}

/** The query and header parameters of `listChanges`. */
export interface RateCardsListChangesOptions {
  /** How many items, 1 to 100; 20 by default. */
  limit?: number | undefined;
  /** The `next_cursor` of the previous page; omit it for the first page. Send it back as is, with the same filters and `order`: pages never repeat or skip an item as the list changes. A cursor from another list is refused (`422 validation_failed`, `invalid` at `after`). */
  after?: string | undefined;
}

/** The query and header parameters of `updateRates`. */
export interface RateCardsUpdateRatesOptions {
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
export interface RateCardsUnarchiveOptions {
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
 * The rate cards operations, reached through the client's `rateCards`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class RateCards {
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /**
   * List rate cards
   *
   * Beta: this operation may change in a minor release.
   *
   * The tenant's cards newest first unless `order=asc`, paged by cursor, without their rates (read a
   * card for them); archived ones only with `include_archived`.
   *
   * Await it for the first page: the response body, its properties read on the page, with
   * `items`, `hasNextPage()`, `getNextPage()` and `iterPages()`. Or iterate it with `for await`
   * over every item of every page, fetched on demand.
   */
  public list(
    options?: RateCardsListOptions,
    requestOptions?: RequestOptions
  ): PagePromise<RateCardList, RateCardSummary> {
    return new PagePromise<RateCardList, RateCardSummary>(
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
    options?: RateCardsListOptions,
    requestOptions?: RequestOptions
  ): APIPromise<RateCardList> {
    const request = new MeteroidRequest("GET", "/api/v2/rate-cards");

    request.setQueryParam("metric", options?.metric);
    request.setQueryParam("include_archived", options?.includeArchived);
    request.setQueryParam("limit", options?.limit);
    request.setQueryParam("after", options?.after);
    request.setQueryParam("order", options?.order);
    return request.send(this.requestCtx, RateCardListSerializer.parse, requestOptions);
  }

  /**
   * Create a rate card
   *
   * Beta: this operation may change in a minor release.
   *
   * Answers the card created, without rates: set them with `PATCH …/rates`. What it rates (its
   * metric, dimensions, denomination, credit unit and unit size) never changes. A taken `code` is
   * refused (`409 code_taken`), as is a metric that does not add up.
   */
  public create(
    createRateCard: CreateRateCard,
    options?: RateCardsCreateOptions,
    requestOptions?: RequestOptions
  ): APIPromise<RateCard> {
    const request = new MeteroidRequest("POST", "/api/v2/rate-cards");

    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    request.setBody(CreateRateCardSerializer.serialize(createRateCard));
    return request.send(this.requestCtx, RateCardSerializer.parse, requestOptions);
  }

  /**
   * Get a rate card
   *
   * Beta: this operation may change in a minor release.
   *
   * The card with the rate of each key and currency in force on `at` (today by default), and
   * the changes scheduled after it.
   */
  public retrieve(
    idOrCode: string,
    options?: RateCardsRetrieveOptions,
    requestOptions?: RequestOptions
  ): APIPromise<RateCard> {
    const request = new MeteroidRequest("GET", "/api/v2/rate-cards/{id_or_code}");

    request.setPathParam("id_or_code", idOrCode);
    request.setQueryParam("at", options?.at);
    return request.send(this.requestCtx, RateCardSerializer.parse, requestOptions);
  }

  /**
   * Update a rate card
   *
   * Beta: this operation may change in a minor release.
   *
   * A JSON merge patch of its name and what unmatched usage does. What it rates never changes.
   */
  public update(
    idOrCode: string,
    updateRateCard: UpdateRateCard,
    requestOptions?: RequestOptions
  ): APIPromise<RateCard> {
    const request = new MeteroidRequest("PATCH", "/api/v2/rate-cards/{id_or_code}");

    request.setPathParam("id_or_code", idOrCode);
    request.setBody(UpdateRateCardSerializer.serialize(updateRateCard));
    return request.send(this.requestCtx, RateCardSerializer.parse, requestOptions);
  }

  /**
   * Archive a rate card
   *
   * Beta: this operation may change in a minor release.
   *
   * Off the catalog for new prices (a plan draft, an add-on or a subscription's own charge
   * pricing by it is refused); the prices it rates keep rating, and its rates can still be set.
   * Recorded in its changes.
   */
  public archive(
    idOrCode: string,
    options?: RateCardsArchiveOptions,
    requestOptions?: RequestOptions
  ): APIPromise<RateCard> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/rate-cards/{id_or_code}/archive"
    );

    request.setPathParam("id_or_code", idOrCode);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(this.requestCtx, RateCardSerializer.parse, requestOptions);
  }

  /**
   * List a rate card's changes
   *
   * Beta: this operation may change in a minor release.
   *
   * Newest first: its creation, each batch of rates with the rate each key had before, and each
   * rename, with who made it. Paged by cursor like every list.
   *
   * Await it for the first page: the response body, its properties read on the page, with
   * `items`, `hasNextPage()`, `getNextPage()` and `iterPages()`. Or iterate it with `for await`
   * over every item of every page, fetched on demand.
   */
  public listChanges(
    idOrCode: string,
    options?: RateCardsListChangesOptions,
    requestOptions?: RequestOptions
  ): PagePromise<RateCardChangeList, RateCardChange> {
    return new PagePromise<RateCardChangeList, RateCardChange>(
      {
        style: "cursor",
        items: (page) => page.data,
        hasMore: (page) => page.hasMore,
        nextCursor: (page) => page.nextCursor,
        fetch: (cursor) =>
          this.#listChanges(
            idOrCode,
            cursor === undefined ? options : { ...options, after: cursor },
            requestOptions
          ),
      },
      options?.after
    );
  }

  #listChanges(
    idOrCode: string,
    options?: RateCardsListChangesOptions,
    requestOptions?: RequestOptions
  ): APIPromise<RateCardChangeList> {
    const request = new MeteroidRequest("GET", "/api/v2/rate-cards/{id_or_code}/changes");

    request.setPathParam("id_or_code", idOrCode);
    request.setQueryParam("limit", options?.limit);
    request.setQueryParam("after", options?.after);
    return request.send(
      this.requestCtx,
      RateCardChangeListSerializer.parse,
      requestOptions
    );
  }

  /**
   * Set a rate card's rates
   *
   * Beta: this operation may change in a minor release.
   *
   * Sets or removes the rates of the keys and currencies listed, from `effective_from` (today by
   * default); others are untouched. The body lists changes, not a merge patch, though
   * `application/merge-patch+json` is accepted too. Earlier days keep their rates. A key's first rate in a currency may start in the past unless another key rated
   * its usage since; a change or removal starts today or later.
   */
  public updateRates(
    idOrCode: string,
    setRates: SetRates,
    options?: RateCardsUpdateRatesOptions,
    requestOptions?: RequestOptions
  ): APIPromise<RatesSet> {
    const request = new MeteroidRequest("PATCH", "/api/v2/rate-cards/{id_or_code}/rates");

    request.setPathParam("id_or_code", idOrCode);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    request.setBody(SetRatesSerializer.serialize(setRates));
    return request.send(this.requestCtx, RatesSetSerializer.parse, requestOptions);
  }

  /**
   * Unarchive a rate card
   *
   * Beta: this operation may change in a minor release.
   *
   * Back on the catalog for new prices. Recorded in its changes; unarchiving a live card changes
   * nothing.
   */
  public unarchive(
    idOrCode: string,
    options?: RateCardsUnarchiveOptions,
    requestOptions?: RequestOptions
  ): APIPromise<RateCard> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/rate-cards/{id_or_code}/unarchive"
    );

    request.setPathParam("id_or_code", idOrCode);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(this.requestCtx, RateCardSerializer.parse, requestOptions);
  }
}
