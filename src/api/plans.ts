// this file is @generated

import { type CreatePlan, CreatePlanSerializer } from "../models/createPlan.js";
import type { GetPlanVersion } from "../models/getPlanVersion.js";
import type { Order } from "../models/order.js";
import { type Plan, PlanSerializer } from "../models/plan.js";
import { type PlanList, PlanListSerializer } from "../models/planList.js";
import type { PlanStatus } from "../models/planStatus.js";
import {
  type PlanVersionList,
  PlanVersionListSerializer,
} from "../models/planVersionList.js";
import type { PlanVersionSummary } from "../models/planVersionSummary.js";
import { type UpdatePlan, UpdatePlanSerializer } from "../models/updatePlan.js";
import { PlansDraft } from "./plansDraft.js";
import { PlansEntitlements } from "./plansEntitlements.js";
import type { APIPromise } from "../apiPromise.js";
import { PagePromise } from "../pagination.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `list`. */
export interface PlansListOptions {
  /** Only the plans of this family, by code or id. */
  family?: string | undefined;
  /**
   * Only the plans in one of these statuses (repeat the parameter for several); left out,
   * every plan but the archived ones.
   */
  status?: PlanStatus[] | undefined;
  /** The archived plans too; refused with `status`, which lists `archived` itself. */
  includeArchived?: boolean | undefined;
  /** How many items, 1 to 100; 20 by default. */
  limit?: number | undefined;
  /** The `next_cursor` of the previous page; omit it for the first page. Send it back as is, with the same filters and `order`: pages never repeat or skip an item as the list changes. A cursor from another list is refused (`422 validation_failed`, `invalid` at `after`). */
  after?: string | undefined;
  /** `desc`, newest first (the default), or `asc`, oldest first. */
  order?: Order | undefined;
}

/** The query and header parameters of `create`. */
export interface PlansCreateOptions {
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
export interface PlansRetrieveOptions {
  version?: GetPlanVersion | undefined;
}

/** The query and header parameters of `archive`. */
export interface PlansArchiveOptions {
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
export interface PlansUnarchiveOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey?: string | undefined;
}

/** The query and header parameters of `listVersions`. */
export interface PlansListVersionsOptions {
  /** How many items, 1 to 100; 20 by default. */
  limit?: number | undefined;
  /** The `next_cursor` of the previous page; omit it for the first page. Send it back as is, with the same filters and `order`: pages never repeat or skip an item as the list changes. A cursor from another list is refused (`422 validation_failed`, `invalid` at `after`). */
  after?: string | undefined;
  /**
   * `desc`, newest first (the default), or `asc`, oldest first. Send the same one with each
   * page's cursor.
   */
  order?: Order | undefined;
}

/**
 * The plans operations, reached through the client's `plans`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class Plans {
  private _draft?: PlansDraft;
  private _entitlements?: PlansEntitlements;
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /** The draft operations. */
  public get draft(): PlansDraft {
    this._draft ??= new PlansDraft(this.requestCtx);
    return this._draft;
  }

  /** The entitlements operations. */
  public get entitlements(): PlansEntitlements {
    this._entitlements ??= new PlansEntitlements(this.requestCtx);
    return this._entitlements;
  }

  /**
   * List plans
   *
   * The tenant's plans newest first unless `order=asc`, paged by cursor, each without its versions
   * (read one with `GET /plans/{id_or_code}`). Archived plans are left out unless `status=archived`.
   *
   * Await it for the first page: the response body, its properties read on the page, with
   * `items`, `hasNextPage()`, `getNextPage()` and `iterPages()`. Or iterate it with `for await`
   * over every item of every page, fetched on demand.
   */
  public list(
    options?: PlansListOptions,
    requestOptions?: RequestOptions
  ): PagePromise<PlanList, Plan> {
    return new PagePromise<PlanList, Plan>(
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
    options?: PlansListOptions,
    requestOptions?: RequestOptions
  ): APIPromise<PlanList> {
    const request = new MeteroidRequest("GET", "/api/v2/plans");

    request.setQueryParam("family", options?.family);
    request.setExplodedQueryParam("status", options?.status);
    request.setQueryParam("include_archived", options?.includeArchived);
    request.setQueryParam("limit", options?.limit);
    request.setQueryParam("after", options?.after);
    request.setQueryParam("order", options?.order);
    return request.send(this.requestCtx, PlanListSerializer.parse, requestOptions);
  }

  /**
   * Create a plan
   *
   * The plan with its first version, a draft, in one transaction. Publish it with
   * `POST /api/v2/plans/{id_or_code}/draft/publish`.
   */
  public create(
    createPlan: CreatePlan,
    options?: PlansCreateOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Plan> {
    const request = new MeteroidRequest("POST", "/api/v2/plans");

    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    request.setBody(CreatePlanSerializer.serialize(createPlan));
    return request.send(this.requestCtx, PlanSerializer.parse, requestOptions);
  }

  /**
   * Get a plan
   *
   * The plan's live fields with one of its versions: the active one by default (the draft of a
   * plan never published), `?version=draft`, or `?version=<number>`.
   */
  public retrieve(
    idOrCode: string,
    options?: PlansRetrieveOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Plan> {
    const request = new MeteroidRequest("GET", "/api/v2/plans/{id_or_code}");

    request.setPathParam("id_or_code", idOrCode);
    request.setQueryParam("version", options?.version);
    return request.send(this.requestCtx, PlanSerializer.parse, requestOptions);
  }

  /**
   * Update a plan
   *
   * A JSON merge patch of its live fields: name, description, what it is sold for, listing and
   * start offer, written together or not at all. Versions are written through the draft, the status by `…/archive` and `…/unarchive`.
   */
  public update(
    idOrCode: string,
    updatePlan: UpdatePlan,
    requestOptions?: RequestOptions
  ): APIPromise<Plan> {
    const request = new MeteroidRequest("PATCH", "/api/v2/plans/{id_or_code}");

    request.setPathParam("id_or_code", idOrCode);
    request.setBody(UpdatePlanSerializer.serialize(updatePlan));
    return request.send(this.requestCtx, PlanSerializer.parse, requestOptions);
  }

  /**
   * Archive a plan
   *
   * No longer sold, and off the self-serve ladder; its subscriptions keep it.
   */
  public archive(
    idOrCode: string,
    options?: PlansArchiveOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Plan> {
    const request = new MeteroidRequest("POST", "/api/v2/plans/{id_or_code}/archive");

    request.setPathParam("id_or_code", idOrCode);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(this.requestCtx, PlanSerializer.parse, requestOptions);
  }

  /**
   * Unarchive a plan
   *
   * Sold again; it does not return to the self-serve ladder by itself.
   */
  public unarchive(
    idOrCode: string,
    options?: PlansUnarchiveOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Plan> {
    const request = new MeteroidRequest("POST", "/api/v2/plans/{id_or_code}/unarchive");

    request.setPathParam("id_or_code", idOrCode);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(this.requestCtx, PlanSerializer.parse, requestOptions);
  }

  /**
   * List a plan's versions
   *
   * Every version of the plan, newest first unless `order=asc`, paged by cursor: the published
   * ones and the draft, each without its charges.
   *
   * Await it for the first page: the response body, its properties read on the page, with
   * `items`, `hasNextPage()`, `getNextPage()` and `iterPages()`. Or iterate it with `for await`
   * over every item of every page, fetched on demand.
   */
  public listVersions(
    idOrCode: string,
    options?: PlansListVersionsOptions,
    requestOptions?: RequestOptions
  ): PagePromise<PlanVersionList, PlanVersionSummary> {
    return new PagePromise<PlanVersionList, PlanVersionSummary>(
      {
        style: "cursor",
        items: (page) => page.data,
        hasMore: (page) => page.hasMore,
        nextCursor: (page) => page.nextCursor,
        fetch: (cursor) =>
          this.#listVersions(
            idOrCode,
            cursor === undefined ? options : { ...options, after: cursor },
            requestOptions
          ),
      },
      options?.after
    );
  }

  #listVersions(
    idOrCode: string,
    options?: PlansListVersionsOptions,
    requestOptions?: RequestOptions
  ): APIPromise<PlanVersionList> {
    const request = new MeteroidRequest("GET", "/api/v2/plans/{id_or_code}/versions");

    request.setPathParam("id_or_code", idOrCode);
    request.setQueryParam("limit", options?.limit);
    request.setQueryParam("after", options?.after);
    request.setQueryParam("order", options?.order);
    return request.send(this.requestCtx, PlanVersionListSerializer.parse, requestOptions);
  }
}
