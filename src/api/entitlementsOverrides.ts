// this file is @generated

import {
  type CreateEntitlementOverride,
  CreateEntitlementOverrideSerializer,
} from "../models/createEntitlementOverride.js";
import { type Entitlement, EntitlementSerializer } from "../models/entitlement.js";
import {
  type EntitlementOverrideList,
  EntitlementOverrideListSerializer,
} from "../models/entitlementOverrideList.js";
import type { Order } from "../models/order.js";
import {
  type UpdateEntitlementOverride,
  UpdateEntitlementOverrideSerializer,
} from "../models/updateEntitlementOverride.js";
import type { APIPromise } from "../apiPromise.js";
import { PagePromise } from "../pagination.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `list`. */
export interface EntitlementsOverridesListOptions {
  /** Only the rows of this feature (code or id). */
  feature?: string | undefined;
  /** How many items, 1 to 100; 20 by default. */
  limit?: number | undefined;
  /** The `next_cursor` of the previous page; omit it for the first page. Send it back as is, with the same filters and `order`: pages never repeat or skip an item as the list changes. A cursor from another list is refused (`422 validation_failed`, `invalid` at `after`). */
  after?: string | undefined;
  /** `desc`, newest first (the default), or `asc`, oldest first. */
  order?: Order | undefined;
}

/** The query and header parameters of `create`. */
export interface EntitlementsOverridesCreateOptions {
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
 * The entitlements overrides operations, reached through the client's `entitlements.overrides`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class EntitlementsOverrides {
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /**
   * List a customer's overrides
   *
   * The open rows on the customer and on its stored resources, newest first unless `order=asc`.
   *
   * Await it for the first page: the response body, its properties read on the page, with
   * `items`, `hasNextPage()`, `getNextPage()` and `iterPages()`. Or iterate it with `for await`
   * over every item of every page, fetched on demand.
   */
  public list(
    idOrExternalId: string,
    options?: EntitlementsOverridesListOptions,
    requestOptions?: RequestOptions
  ): PagePromise<EntitlementOverrideList, Entitlement> {
    return new PagePromise<EntitlementOverrideList, Entitlement>(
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
    options?: EntitlementsOverridesListOptions,
    requestOptions?: RequestOptions
  ): APIPromise<EntitlementOverrideList> {
    const request = new MeteroidRequest(
      "GET",
      "/api/v2/customers/{id_or_external_id}/entitlement-overrides"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setQueryParam("feature", options?.feature);
    request.setQueryParam("limit", options?.limit);
    request.setQueryParam("after", options?.after);
    request.setQueryParam("order", options?.order);
    return request.send(
      this.requestCtx,
      EntitlementOverrideListSerializer.parse,
      requestOptions
    );
  }

  /**
   * Create a customer's override
   *
   * A row on the customer, or with `resource` for one of its stored resources only. `effect` is
   * `raise_to` by default: the customer gets at least this value, and a plan granting more still
   * wins. `set` replaces what the plans give; `cap_at` limits it.
   */
  public create(
    idOrExternalId: string,
    createEntitlementOverride: CreateEntitlementOverride,
    options?: EntitlementsOverridesCreateOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Entitlement> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/customers/{id_or_external_id}/entitlement-overrides"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    request.setBody(
      CreateEntitlementOverrideSerializer.serialize(createEntitlementOverride)
    );
    return request.send(this.requestCtx, EntitlementSerializer.parse, requestOptions);
  }

  /**
   * Get a customer's override
   *
   * One of the customer's open override rows, by id; a revoked one is `404`, its history kept
   * (`GET /entitlements/{id}/history`).
   */
  public retrieve(
    idOrExternalId: string,
    id: string,
    requestOptions?: RequestOptions
  ): APIPromise<Entitlement> {
    const request = new MeteroidRequest(
      "GET",
      "/api/v2/customers/{id_or_external_id}/entitlement-overrides/{id}"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setPathParam("id", id);
    return request.send(this.requestCtx, EntitlementSerializer.parse, requestOptions);
  }

  /**
   * Revoke a customer's override
   *
   * The row stops applying now; its history is kept (`GET /entitlements/{id}/history`).
   * Revoking it again answers `204` too.
   */
  public delete(
    idOrExternalId: string,
    id: string,
    requestOptions?: RequestOptions
  ): APIPromise<void> {
    const request = new MeteroidRequest(
      "DELETE",
      "/api/v2/customers/{id_or_external_id}/entitlement-overrides/{id}"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setPathParam("id", id);
    return request.sendNoResponseBody(this.requestCtx, requestOptions);
  }

  /**
   * Update a customer's override
   *
   * A merge patch: the row is revoked and its successor written under the same id, its history
   * kept. A concurrent edit of the same row is `409`: read it again.
   */
  public update(
    idOrExternalId: string,
    id: string,
    updateEntitlementOverride: UpdateEntitlementOverride,
    requestOptions?: RequestOptions
  ): APIPromise<Entitlement> {
    const request = new MeteroidRequest(
      "PATCH",
      "/api/v2/customers/{id_or_external_id}/entitlement-overrides/{id}"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setPathParam("id", id);
    request.setBody(
      UpdateEntitlementOverrideSerializer.serialize(updateEntitlementOverride)
    );
    return request.send(this.requestCtx, EntitlementSerializer.parse, requestOptions);
  }
}
