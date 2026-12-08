// this file is @generated

import {
  type CreatePlanEntitlement,
  CreatePlanEntitlementSerializer,
} from "../models/createPlanEntitlement.js";
import { type Entitlement, EntitlementSerializer } from "../models/entitlement.js";
import type { Order } from "../models/order.js";
import {
  type PlanEntitlementList,
  PlanEntitlementListSerializer,
} from "../models/planEntitlementList.js";
import {
  type UpdatePlanEntitlement,
  UpdatePlanEntitlementSerializer,
} from "../models/updatePlanEntitlement.js";
import type { APIPromise } from "../apiPromise.js";
import { PagePromise } from "../pagination.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `list`. */
export interface PlansEntitlementsListOptions {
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
export interface PlansEntitlementsCreateOptions {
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
 * The plans entitlements operations, reached through the client's `plans.entitlements`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class PlansEntitlements {
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /**
   * List a plan's entitlements for all versions
   *
   * The open rows of the plan itself, which apply to every version, newest first unless
   * `order=asc`. A version's own rows read in the version (`GET /plans/{id_or_code}`).
   *
   * Await it for the first page: the response body, its properties read on the page, with
   * `items`, `hasNextPage()`, `getNextPage()` and `iterPages()`. Or iterate it with `for await`
   * over every item of every page, fetched on demand.
   */
  public list(
    idOrCode: string,
    options?: PlansEntitlementsListOptions,
    requestOptions?: RequestOptions
  ): PagePromise<PlanEntitlementList, Entitlement> {
    return new PagePromise<PlanEntitlementList, Entitlement>(
      {
        style: "cursor",
        items: (page) => page.data,
        hasMore: (page) => page.hasMore,
        nextCursor: (page) => page.nextCursor,
        fetch: (cursor) =>
          this.#list(
            idOrCode,
            cursor === undefined ? options : { ...options, after: cursor },
            requestOptions
          ),
      },
      options?.after
    );
  }

  #list(
    idOrCode: string,
    options?: PlansEntitlementsListOptions,
    requestOptions?: RequestOptions
  ): APIPromise<PlanEntitlementList> {
    const request = new MeteroidRequest("GET", "/api/v2/plans/{id_or_code}/entitlements");

    request.setPathParam("id_or_code", idOrCode);
    request.setQueryParam("feature", options?.feature);
    request.setQueryParam("limit", options?.limit);
    request.setQueryParam("after", options?.after);
    request.setQueryParam("order", options?.order);
    return request.send(
      this.requestCtx,
      PlanEntitlementListSerializer.parse,
      requestOptions
    );
  }

  /**
   * Create a plan's entitlement for all versions
   *
   * A row of the plan itself: it applies at once to every version, published ones included, and
   * to the subscriptions on them, without a new version. A version's own row of the feature wins
   * over it.
   */
  public create(
    idOrCode: string,
    createPlanEntitlement: CreatePlanEntitlement,
    options?: PlansEntitlementsCreateOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Entitlement> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/plans/{id_or_code}/entitlements"
    );

    request.setPathParam("id_or_code", idOrCode);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    request.setBody(CreatePlanEntitlementSerializer.serialize(createPlanEntitlement));
    return request.send(this.requestCtx, EntitlementSerializer.parse, requestOptions);
  }

  /**
   * Get a plan's entitlement for all versions
   *
   * One of the plan's open rows, by id; a revoked one is `404`, its history kept
   * (`GET /entitlements/{id}/history`).
   */
  public retrieve(
    idOrCode: string,
    id: string,
    requestOptions?: RequestOptions
  ): APIPromise<Entitlement> {
    const request = new MeteroidRequest(
      "GET",
      "/api/v2/plans/{id_or_code}/entitlements/{id}"
    );

    request.setPathParam("id_or_code", idOrCode);
    request.setPathParam("id", id);
    return request.send(this.requestCtx, EntitlementSerializer.parse, requestOptions);
  }

  /**
   * Revoke a plan's entitlement for all versions
   *
   * The row stops applying now, on every version; its history is kept
   * (`GET /entitlements/{id}/history`). Revoking it again answers `204` too.
   */
  public delete(
    idOrCode: string,
    id: string,
    requestOptions?: RequestOptions
  ): APIPromise<void> {
    const request = new MeteroidRequest(
      "DELETE",
      "/api/v2/plans/{id_or_code}/entitlements/{id}"
    );

    request.setPathParam("id_or_code", idOrCode);
    request.setPathParam("id", id);
    return request.sendNoResponseBody(this.requestCtx, requestOptions);
  }

  /**
   * Update a plan's entitlement for all versions
   *
   * A merge patch: the row is revoked and its successor written under the same id, its history
   * kept. A concurrent edit of the same row is `409`: read it again.
   */
  public update(
    idOrCode: string,
    id: string,
    updatePlanEntitlement: UpdatePlanEntitlement,
    requestOptions?: RequestOptions
  ): APIPromise<Entitlement> {
    const request = new MeteroidRequest(
      "PATCH",
      "/api/v2/plans/{id_or_code}/entitlements/{id}"
    );

    request.setPathParam("id_or_code", idOrCode);
    request.setPathParam("id", id);
    request.setBody(UpdatePlanEntitlementSerializer.serialize(updatePlanEntitlement));
    return request.send(this.requestCtx, EntitlementSerializer.parse, requestOptions);
  }
}
