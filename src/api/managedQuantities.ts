// this file is @generated

import {
  type CreateManagedQuantity,
  CreateManagedQuantitySerializer,
} from "../models/createManagedQuantity.js";
import {
  type ManagedQuantity,
  ManagedQuantitySerializer,
} from "../models/managedQuantity.js";
import {
  type ManagedQuantityList,
  ManagedQuantityListSerializer,
} from "../models/managedQuantityList.js";
import type { Order } from "../models/order.js";
import {
  type UpdateManagedQuantity,
  UpdateManagedQuantitySerializer,
} from "../models/updateManagedQuantity.js";
import type { APIPromise } from "../apiPromise.js";
import { PagePromise } from "../pagination.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `list`. */
export interface ManagedQuantitiesListOptions {
  /** Archived quantities too. */
  includeArchived?: boolean | undefined;
  /** How many items, 1 to 100; 20 by default. */
  limit?: number | undefined;
  /** The `next_cursor` of the previous page; omit it for the first page. Send it back as is, with the same filters and `order`: pages never repeat or skip an item as the list changes. A cursor from another list is refused (`422 validation_failed`, `invalid` at `after`). */
  after?: string | undefined;
  /** `desc`, newest first (the default), or `asc`, oldest first. */
  order?: Order | undefined;
}

/** The query and header parameters of `create`. */
export interface ManagedQuantitiesCreateOptions {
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
export interface ManagedQuantitiesArchiveOptions {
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
export interface ManagedQuantitiesUnarchiveOptions {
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
 * The managed quantities operations, reached through the client's `managedQuantities`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class ManagedQuantities {
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /**
   * List managed quantities
   *
   * The tenant's managed quantities newest first unless `order=asc`, paged by cursor. Archived ones
   * are left out unless `include_archived`.
   *
   * Await it for the first page: the response body, its properties read on the page, with
   * `items`, `hasNextPage()`, `getNextPage()` and `iterPages()`. Or iterate it with `for await`
   * over every item of every page, fetched on demand.
   */
  public list(
    options?: ManagedQuantitiesListOptions,
    requestOptions?: RequestOptions
  ): PagePromise<ManagedQuantityList, ManagedQuantity> {
    return new PagePromise<ManagedQuantityList, ManagedQuantity>(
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
    options?: ManagedQuantitiesListOptions,
    requestOptions?: RequestOptions
  ): APIPromise<ManagedQuantityList> {
    const request = new MeteroidRequest("GET", "/api/v2/managed-quantities");

    request.setQueryParam("include_archived", options?.includeArchived);
    request.setQueryParam("limit", options?.limit);
    request.setQueryParam("after", options?.after);
    request.setQueryParam("order", options?.order);
    return request.send(
      this.requestCtx,
      ManagedQuantityListSerializer.parse,
      requestOptions
    );
  }

  /**
   * Create a managed quantity
   *
   * A count charges can bill per unit of (seats), its code chosen: charges and subscriptions name
   * it by it. Each subscription sets its own starting count.
   */
  public create(
    createManagedQuantity: CreateManagedQuantity,
    options?: ManagedQuantitiesCreateOptions,
    requestOptions?: RequestOptions
  ): APIPromise<ManagedQuantity> {
    const request = new MeteroidRequest("POST", "/api/v2/managed-quantities");

    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    request.setBody(CreateManagedQuantitySerializer.serialize(createManagedQuantity));
    return request.send(this.requestCtx, ManagedQuantitySerializer.parse, requestOptions);
  }

  /**
   * Get a managed quantity
   *
   * By id or code, archived or not.
   */
  public retrieve(
    idOrCode: string,
    requestOptions?: RequestOptions
  ): APIPromise<ManagedQuantity> {
    const request = new MeteroidRequest("GET", "/api/v2/managed-quantities/{id_or_code}");

    request.setPathParam("id_or_code", idOrCode);
    return request.send(this.requestCtx, ManagedQuantitySerializer.parse, requestOptions);
  }

  /**
   * Update a managed quantity
   *
   * A JSON merge patch of its name and when changes take effect; the code never changes. A new
   * `on_increase` or `on_decrease` applies to every subscription counting it, from its next
   * change.
   */
  public update(
    idOrCode: string,
    updateManagedQuantity: UpdateManagedQuantity,
    requestOptions?: RequestOptions
  ): APIPromise<ManagedQuantity> {
    const request = new MeteroidRequest(
      "PATCH",
      "/api/v2/managed-quantities/{id_or_code}"
    );

    request.setPathParam("id_or_code", idOrCode);
    request.setBody(UpdateManagedQuantitySerializer.serialize(updateManagedQuantity));
    return request.send(this.requestCtx, ManagedQuantitySerializer.parse, requestOptions);
  }

  /**
   * Archive a managed quantity
   *
   * Off the catalog for new charges (a plan draft, an add-on or a subscription's own charge
   * naming it is refused); the plans and subscriptions counting it keep billing, and a
   * subscription's count of it can still change.
   */
  public archive(
    idOrCode: string,
    options?: ManagedQuantitiesArchiveOptions,
    requestOptions?: RequestOptions
  ): APIPromise<ManagedQuantity> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/managed-quantities/{id_or_code}/archive"
    );

    request.setPathParam("id_or_code", idOrCode);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(this.requestCtx, ManagedQuantitySerializer.parse, requestOptions);
  }

  /**
   * Unarchive a managed quantity
   *
   * New charges may count it again. Unarchiving a live quantity changes nothing.
   */
  public unarchive(
    idOrCode: string,
    options?: ManagedQuantitiesUnarchiveOptions,
    requestOptions?: RequestOptions
  ): APIPromise<ManagedQuantity> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/managed-quantities/{id_or_code}/unarchive"
    );

    request.setPathParam("id_or_code", idOrCode);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(this.requestCtx, ManagedQuantitySerializer.parse, requestOptions);
  }
}
