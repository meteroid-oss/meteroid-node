// this file is @generated

import type { Order } from "../models/order.js";
import { type PutResource, PutResourceSerializer } from "../models/putResource.js";
import { type Resource, ResourceSerializer } from "../models/resource.js";
import { type ResourceList, ResourceListSerializer } from "../models/resourceList.js";
import type { APIPromise } from "../apiPromise.js";
import { PagePromise } from "../pagination.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `list`. */
export interface ResourcesListOptions {
  /** Only resources of this type, by code or id. */
  type?: string | undefined;
  /** Archived resources are left out unless asked. */
  includeArchived?: boolean | undefined;
  /** How many items, 1 to 100; 20 by default. */
  limit?: number | undefined;
  /** The `next_cursor` of the previous page; omit it for the first page. Send it back as is, with the same filters and `order`: pages never repeat or skip an item as the list changes. A cursor from another list is refused (`422 validation_failed`, `invalid` at `after`). */
  after?: string | undefined;
  /** `desc`, newest first (the default), or `asc`, oldest first. */
  order?: Order | undefined;
}

/** The query and header parameters of `archive`. */
export interface ResourcesArchiveOptions {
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
export interface ResourcesUnarchiveOptions {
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
 * The resources operations, reached through the client's `resources`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class Resources {
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /**
   * List a customer's resources
   *
   * Its stored resources newest first unless `order=asc`, paged by cursor.
   *
   * Await it for the first page: the response body, its properties read on the page, with
   * `items`, `hasNextPage()`, `getNextPage()` and `iterPages()`. Or iterate it with `for await`
   * over every item of every page, fetched on demand.
   */
  public list(
    idOrExternalId: string,
    options?: ResourcesListOptions,
    requestOptions?: RequestOptions
  ): PagePromise<ResourceList, Resource> {
    return new PagePromise<ResourceList, Resource>(
      {
        style: "cursor",
        items: (page) => page.data,
        hasMore: (page) => page.hasMore,
        nextCursor: (page) => page.nextCursor,
        fetch: (cursor) =>
          this.#list(
            idOrExternalId,
            cursor === undefined ? options : { ...options, after: cursor },
            requestOptions
          ),
      },
      options?.after
    );
  }

  #list(
    idOrExternalId: string,
    options?: ResourcesListOptions,
    requestOptions?: RequestOptions
  ): APIPromise<ResourceList> {
    const request = new MeteroidRequest(
      "GET",
      "/api/v2/customers/{id_or_external_id}/resources"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setQueryParam("type", options?.type);
    request.setQueryParam("include_archived", options?.includeArchived);
    request.setQueryParam("limit", options?.limit);
    request.setQueryParam("after", options?.after);
    request.setQueryParam("order", options?.order);
    return request.send(this.requestCtx, ResourceListSerializer.parse, requestOptions);
  }

  /**
   * Get a customer's resource
   *
   * One of the customer's stored resources, by its type's code and its key value, archived or
   * not.
   */
  public retrieve(
    idOrExternalId: string,
    type: string,
    key: string,
    requestOptions?: RequestOptions
  ): APIPromise<Resource> {
    const request = new MeteroidRequest(
      "GET",
      "/api/v2/customers/{id_or_external_id}/resources/{type}/{key}"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setPathParam("type", type);
    request.setPathParam("key", key);
    return request.send(this.requestCtx, ResourceSerializer.parse, requestOptions);
  }

  /**
   * Store a customer's resource
   *
   * Creates the resource (`201`) or replaces its name and attributes (`200`); its archive is
   * unchanged. Up to 10,000 per customer and type.
   */
  public update(
    idOrExternalId: string,
    type: string,
    key: string,
    putResource: PutResource,
    requestOptions?: RequestOptions
  ): APIPromise<Resource> {
    const request = new MeteroidRequest(
      "PUT",
      "/api/v2/customers/{id_or_external_id}/resources/{type}/{key}"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setPathParam("type", type);
    request.setPathParam("key", key);
    request.setBody(PutResourceSerializer.serialize(putResource));
    return request.send(this.requestCtx, ResourceSerializer.parse, requestOptions);
  }

  /**
   * Delete a customer's resource
   *
   * Refused while a subscription (not aborted), a quote, a checkout session or an override, current
   * or past, names it: archive it instead.
   */
  public delete(
    idOrExternalId: string,
    type: string,
    key: string,
    requestOptions?: RequestOptions
  ): APIPromise<void> {
    const request = new MeteroidRequest(
      "DELETE",
      "/api/v2/customers/{id_or_external_id}/resources/{type}/{key}"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setPathParam("type", type);
    request.setPathParam("key", key);
    return request.sendNoResponseBody(this.requestCtx, requestOptions);
  }

  /**
   * Archive a customer's resource
   *
   * It still resolves in checks, and what names it keeps working.
   */
  public archive(
    idOrExternalId: string,
    type: string,
    key: string,
    options?: ResourcesArchiveOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Resource> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/customers/{id_or_external_id}/resources/{type}/{key}/archive"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setPathParam("type", type);
    request.setPathParam("key", key);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(this.requestCtx, ResourceSerializer.parse, requestOptions);
  }

  /**
   * Unarchive a customer's resource
   *
   * It can be named by new subscriptions, quotes, checkout sessions and overrides again.
   */
  public unarchive(
    idOrExternalId: string,
    type: string,
    key: string,
    options?: ResourcesUnarchiveOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Resource> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/customers/{id_or_external_id}/resources/{type}/{key}/unarchive"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setPathParam("type", type);
    request.setPathParam("key", key);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(this.requestCtx, ResourceSerializer.parse, requestOptions);
  }
}
