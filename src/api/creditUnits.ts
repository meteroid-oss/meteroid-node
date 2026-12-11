// this file is @generated

import {
  type CreateCreditUnit,
  CreateCreditUnitSerializer,
} from "../models/createCreditUnit.js";
import { type CreditUnit, CreditUnitSerializer } from "../models/creditUnit.js";
import {
  type CreditUnitList,
  CreditUnitListSerializer,
} from "../models/creditUnitList.js";
import type { Order } from "../models/order.js";
import {
  type UpdateCreditUnit,
  UpdateCreditUnitSerializer,
} from "../models/updateCreditUnit.js";
import type { APIPromise } from "../apiPromise.js";
import { PagePromise } from "../pagination.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `list`. */
export interface CreditUnitsListOptions {
  /** Archived units too. */
  includeArchived?: boolean | undefined;
  /** How many items, 1 to 100; 20 by default. */
  limit?: number | undefined;
  /** The `next_cursor` of the previous page; omit it for the first page. Send it back as is, with the same filters and `order`: pages never repeat or skip an item as the list changes. A cursor from another list is refused (`422 validation_failed`, `invalid` at `after`). */
  after?: string | undefined;
  /** `desc`, newest first (the default), or `asc`, oldest first. */
  order?: Order | undefined;
}

/** The query and header parameters of `create`. */
export interface CreditUnitsCreateOptions {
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
export interface CreditUnitsArchiveOptions {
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
export interface CreditUnitsUnarchiveOptions {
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
 * The credit units operations, reached through the client's `creditUnits`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class CreditUnits {
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /**
   * List credit units
   *
   * Plan feature.
   *
   * The tenant's credit units with their prices, newest first unless `order=asc`, paged by cursor;
   * archived ones only with `include_archived`.
   *
   * Await it for the first page: the response body, its properties read on the page, with
   * `items`, `hasNextPage()`, `getNextPage()` and `iterPages()`. Or iterate it with `for await`
   * over every item of every page, fetched on demand.
   */
  public list(
    options?: CreditUnitsListOptions,
    requestOptions?: RequestOptions
  ): PagePromise<CreditUnitList, CreditUnit> {
    return new PagePromise<CreditUnitList, CreditUnit>(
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
    options?: CreditUnitsListOptions,
    requestOptions?: RequestOptions
  ): APIPromise<CreditUnitList> {
    const request = new MeteroidRequest("GET", "/api/v2/credit-units");

    request.setQueryParam("include_archived", options?.includeArchived);
    request.setQueryParam("limit", options?.limit);
    request.setQueryParam("after", options?.after);
    request.setQueryParam("order", options?.order);
    return request.send(this.requestCtx, CreditUnitListSerializer.parse, requestOptions);
  }

  /**
   * Create a credit unit
   *
   * Plan feature.
   *
   * Price usage in it with a charge's `credit_unit`, grant it with a credit pack, and sell it
   * once it has a `product` and a price. The unit is created with its product and prices at
   * once: a refused price creates nothing.
   */
  public create(
    createCreditUnit: CreateCreditUnit,
    options?: CreditUnitsCreateOptions,
    requestOptions?: RequestOptions
  ): APIPromise<CreditUnit> {
    const request = new MeteroidRequest("POST", "/api/v2/credit-units");

    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    request.setBody(CreateCreditUnitSerializer.serialize(createCreditUnit));
    return request.send(this.requestCtx, CreditUnitSerializer.parse, requestOptions);
  }

  /**
   * Get a credit unit
   *
   * Plan feature.
   *
   * By id, or by code (matched upper-cased), with its price in each currency it is sold in.
   */
  public retrieve(
    idOrCode: string,
    requestOptions?: RequestOptions
  ): APIPromise<CreditUnit> {
    const request = new MeteroidRequest("GET", "/api/v2/credit-units/{id_or_code}");

    request.setPathParam("id_or_code", idOrCode);
    return request.send(this.requestCtx, CreditUnitSerializer.parse, requestOptions);
  }

  /**
   * Update a credit unit
   *
   * Plan feature.
   *
   * A JSON merge patch; the code and the precision never change.
   */
  public update(
    idOrCode: string,
    updateCreditUnit: UpdateCreditUnit,
    requestOptions?: RequestOptions
  ): APIPromise<CreditUnit> {
    const request = new MeteroidRequest("PATCH", "/api/v2/credit-units/{id_or_code}");

    request.setPathParam("id_or_code", idOrCode);
    request.setBody(UpdateCreditUnitSerializer.serialize(updateCreditUnit));
    return request.send(this.requestCtx, CreditUnitSerializer.parse, requestOptions);
  }

  /**
   * Archive a credit unit
   *
   * Plan feature.
   *
   * No new price, pack or grant may use it; prices, packs and wallets in it keep working.
   */
  public archive(
    idOrCode: string,
    options?: CreditUnitsArchiveOptions,
    requestOptions?: RequestOptions
  ): APIPromise<CreditUnit> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/credit-units/{id_or_code}/archive"
    );

    request.setPathParam("id_or_code", idOrCode);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(this.requestCtx, CreditUnitSerializer.parse, requestOptions);
  }

  /**
   * Unarchive a credit unit
   *
   * Plan feature.
   *
   * New prices, packs and grants may use it again. Refused (`403`) when credit pricing is not in
   * the organization's plan.
   */
  public unarchive(
    idOrCode: string,
    options?: CreditUnitsUnarchiveOptions,
    requestOptions?: RequestOptions
  ): APIPromise<CreditUnit> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/credit-units/{id_or_code}/unarchive"
    );

    request.setPathParam("id_or_code", idOrCode);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(this.requestCtx, CreditUnitSerializer.parse, requestOptions);
  }
}
