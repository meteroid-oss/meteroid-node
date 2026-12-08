// this file is @generated

import { type AddOn, AddOnSerializer } from "../models/addOn.js";
import { type AddOnList, AddOnListSerializer } from "../models/addOnList.js";
import { type CreateAddOn, CreateAddOnSerializer } from "../models/createAddOn.js";
import type { Order } from "../models/order.js";
import { type UpdateAddOn, UpdateAddOnSerializer } from "../models/updateAddOn.js";
import type { APIPromise } from "../apiPromise.js";
import { PagePromise } from "../pagination.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `list`. */
export interface AddOnsListOptions {
  /** Archived add-ons too. */
  includeArchived?: boolean | undefined;
  /** How many items, 1 to 100; 20 by default. */
  limit?: number | undefined;
  /** The `next_cursor` of the previous page; omit it for the first page. Send it back as is, with the same filters and `order`: pages never repeat or skip an item as the list changes. A cursor from another list is refused (`422 validation_failed`, `invalid` at `after`). */
  after?: string | undefined;
  /** `desc`, newest first (the default), or `asc`, oldest first. */
  order?: Order | undefined;
}

/** The query and header parameters of `create`. */
export interface AddOnsCreateOptions {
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
export interface AddOnsArchiveOptions {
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
export interface AddOnsUnarchiveOptions {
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
 * The add ons operations, reached through the client's `addOns`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class AddOns {
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /**
   * List add-ons
   *
   * The tenant's add-ons newest first unless `order=asc`, paged by cursor, each with its charge and
   * what it grants. Archived ones are left out unless `include_archived`.
   *
   * Await it for the first page: the response body, its properties read on the page, with
   * `items`, `hasNextPage()`, `getNextPage()` and `iterPages()`. Or iterate it with `for await`
   * over every item of every page, fetched on demand.
   */
  public list(
    options?: AddOnsListOptions,
    requestOptions?: RequestOptions
  ): PagePromise<AddOnList, AddOn> {
    return new PagePromise<AddOnList, AddOn>(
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
    options?: AddOnsListOptions,
    requestOptions?: RequestOptions
  ): APIPromise<AddOnList> {
    const request = new MeteroidRequest("GET", "/api/v2/add-ons");

    request.setQueryParam("include_archived", options?.includeArchived);
    request.setQueryParam("limit", options?.limit);
    request.setQueryParam("after", options?.after);
    request.setQueryParam("order", options?.order);
    return request.send(this.requestCtx, AddOnListSerializer.parse, requestOptions);
  }

  /**
   * Create an add-on
   *
   * A priced charge of an existing product, sold beside plans whose versions offer it. Its
   * prices are per currency and cadence, each `*` (an add-on has no options); a charge without a
   * quantity, a preset or a price is refused.
   */
  public create(
    createAddOn: CreateAddOn,
    options?: AddOnsCreateOptions,
    requestOptions?: RequestOptions
  ): APIPromise<AddOn> {
    const request = new MeteroidRequest("POST", "/api/v2/add-ons");

    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    request.setBody(CreateAddOnSerializer.serialize(createAddOn));
    return request.send(this.requestCtx, AddOnSerializer.parse, requestOptions);
  }

  /**
   * Get an add-on
   *
   * By id or code, archived or not, with its charge and what it grants.
   */
  public retrieve(idOrCode: string, requestOptions?: RequestOptions): APIPromise<AddOn> {
    const request = new MeteroidRequest("GET", "/api/v2/add-ons/{id_or_code}");

    request.setPathParam("id_or_code", idOrCode);
    return request.send(this.requestCtx, AddOnSerializer.parse, requestOptions);
  }

  /**
   * Update an add-on
   *
   * A JSON merge patch of its live fields; `prices` replaces every price of its charge. How the
   * charge bills its product is fixed once created.
   */
  public update(
    idOrCode: string,
    updateAddOn: UpdateAddOn,
    requestOptions?: RequestOptions
  ): APIPromise<AddOn> {
    const request = new MeteroidRequest("PATCH", "/api/v2/add-ons/{id_or_code}");

    request.setPathParam("id_or_code", idOrCode);
    request.setBody(UpdateAddOnSerializer.serialize(updateAddOn));
    return request.send(this.requestCtx, AddOnSerializer.parse, requestOptions);
  }

  /**
   * Archive an add-on
   *
   * No longer sold; the subscriptions holding it keep it.
   */
  public archive(
    idOrCode: string,
    options?: AddOnsArchiveOptions,
    requestOptions?: RequestOptions
  ): APIPromise<AddOn> {
    const request = new MeteroidRequest("POST", "/api/v2/add-ons/{id_or_code}/archive");

    request.setPathParam("id_or_code", idOrCode);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(this.requestCtx, AddOnSerializer.parse, requestOptions);
  }

  /**
   * Unarchive an add-on
   *
   * Sold again. Unarchiving a live add-on changes nothing.
   */
  public unarchive(
    idOrCode: string,
    options?: AddOnsUnarchiveOptions,
    requestOptions?: RequestOptions
  ): APIPromise<AddOn> {
    const request = new MeteroidRequest("POST", "/api/v2/add-ons/{id_or_code}/unarchive");

    request.setPathParam("id_or_code", idOrCode);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(this.requestCtx, AddOnSerializer.parse, requestOptions);
  }
}
