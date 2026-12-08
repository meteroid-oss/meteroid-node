// this file is @generated

import { type CheckCoupon, CheckCouponSerializer } from "../models/checkCoupon.js";
import { type Coupon, CouponSerializer } from "../models/coupon.js";
import { type CouponCheck, CouponCheckSerializer } from "../models/couponCheck.js";
import { type CouponList, CouponListSerializer } from "../models/couponList.js";
import type { CouponStatus } from "../models/couponStatus.js";
import { type CreateCoupon, CreateCouponSerializer } from "../models/createCoupon.js";
import type { Order } from "../models/order.js";
import { type UpdateCoupon, UpdateCouponSerializer } from "../models/updateCoupon.js";
import type { APIPromise } from "../apiPromise.js";
import { PagePromise } from "../pagination.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `list`. */
export interface CouponsListOptions {
  /**
   * Only the coupons in one of these statuses (repeat the parameter for several); every
   * coupon not archived when left out.
   */
  status?: CouponStatus[] | undefined;
  /** The archived coupons too; refused with `status`, which lists `archived` itself. */
  includeArchived?: boolean | undefined;
  /** How many items, 1 to 100; 20 by default. */
  limit?: number | undefined;
  /** The `next_cursor` of the previous page; omit it for the first page. Send it back as is, with the same filters and `order`: pages never repeat or skip an item as the list changes. A cursor from another list is refused (`422 validation_failed`, `invalid` at `after`). */
  after?: string | undefined;
  /** `desc`, newest first (the default), or `asc`, oldest first. */
  order?: Order | undefined;
}

/** The query and header parameters of `create`. */
export interface CouponsCreateOptions {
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
export interface CouponsArchiveOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey?: string | undefined;
}

/** The query and header parameters of `disable`. */
export interface CouponsDisableOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey?: string | undefined;
}

/** The query and header parameters of `enable`. */
export interface CouponsEnableOptions {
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
export interface CouponsUnarchiveOptions {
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
 * The coupons operations, reached through the client's `coupons`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class Coupons {
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /**
   * List coupons
   *
   * The tenant's coupons newest first unless `order=asc`, paged by cursor: every coupon not
   * archived, or those of `status`.
   *
   * Await it for the first page: the response body, its properties read on the page, with
   * `items`, `hasNextPage()`, `getNextPage()` and `iterPages()`. Or iterate it with `for await`
   * over every item of every page, fetched on demand.
   */
  public list(
    options?: CouponsListOptions,
    requestOptions?: RequestOptions
  ): PagePromise<CouponList, Coupon> {
    return new PagePromise<CouponList, Coupon>(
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
    options?: CouponsListOptions,
    requestOptions?: RequestOptions
  ): APIPromise<CouponList> {
    const request = new MeteroidRequest("GET", "/api/v2/coupons");

    request.setExplodedQueryParam("status", options?.status);
    request.setQueryParam("include_archived", options?.includeArchived);
    request.setQueryParam("limit", options?.limit);
    request.setQueryParam("after", options?.after);
    request.setQueryParam("order", options?.order);
    return request.send(this.requestCtx, CouponListSerializer.parse, requestOptions);
  }

  /**
   * Create a coupon
   *
   * Creates an enabled coupon giving either a `discount` (or promotional credit) or a catalog
   * `offer`, never both. A code a live coupon holds, ignoring case, is refused
   * (`409 code_taken`). Promotional credit takes no duration and is never `reusable`; an offer
   * takes no duration or add-ons, and is not `reusable` when it gives credit.
   */
  public create(
    createCoupon: CreateCoupon,
    options?: CouponsCreateOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Coupon> {
    const request = new MeteroidRequest("POST", "/api/v2/coupons");

    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    request.setBody(CreateCouponSerializer.serialize(createCoupon));
    return request.send(this.requestCtx, CouponSerializer.parse, requestOptions);
  }

  /**
   * Get a coupon
   *
   * By id, or by code: the live coupon of that code, else the newest archived one.
   */
  public retrieve(idOrCode: string, requestOptions?: RequestOptions): APIPromise<Coupon> {
    const request = new MeteroidRequest("GET", "/api/v2/coupons/{id_or_code}");

    request.setPathParam("id_or_code", idOrCode);
    return request.send(this.requestCtx, CouponSerializer.parse, requestOptions);
  }

  /**
   * Update a coupon
   *
   * A JSON merge patch. The code, the redemption limit and `reusable` never change, nor does what
   * a coupon gives: a discount of its own (changed, it reaches later redemptions only, and is
   * refused while an open quote offers the coupon) or a catalog offer (another reaches later
   * redemptions only).
   */
  public update(
    idOrCode: string,
    updateCoupon: UpdateCoupon,
    requestOptions?: RequestOptions
  ): APIPromise<Coupon> {
    const request = new MeteroidRequest("PATCH", "/api/v2/coupons/{id_or_code}");

    request.setPathParam("id_or_code", idOrCode);
    request.setBody(UpdateCouponSerializer.serialize(updateCoupon));
    return request.send(this.requestCtx, CouponSerializer.parse, requestOptions);
  }

  /**
   * Archive a coupon
   *
   * It can no longer be redeemed, and its code is free for a new coupon; its redemptions keep
   * what they were given.
   */
  public archive(
    idOrCode: string,
    options?: CouponsArchiveOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Coupon> {
    const request = new MeteroidRequest("POST", "/api/v2/coupons/{id_or_code}/archive");

    request.setPathParam("id_or_code", idOrCode);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(this.requestCtx, CouponSerializer.parse, requestOptions);
  }

  /**
   * Check a code
   *
   * Whether the code would be redeemed now, and what it would give; nothing is written or held.
   * Checked on a running `subscription`, a new subscription of a `plan`, or the code alone, with
   * the `customer`'s eligibility if sent. Always `200` for a well-formed request, even
   * for an unknown code (`valid: false`, `not_found`).
   */
  public check(
    idOrCode: string,
    checkCoupon: CheckCoupon,
    requestOptions?: RequestOptions
  ): APIPromise<CouponCheck> {
    const request = new MeteroidRequest("POST", "/api/v2/coupons/{id_or_code}/check");

    request.setPathParam("id_or_code", idOrCode);
    request.setBody(CheckCouponSerializer.serialize(checkCoupon));
    return request.send(this.requestCtx, CouponCheckSerializer.parse, requestOptions);
  }

  /**
   * Disable a coupon
   *
   * Not redeemable until enabled again; its redemptions keep what they were given.
   */
  public disable(
    idOrCode: string,
    options?: CouponsDisableOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Coupon> {
    const request = new MeteroidRequest("POST", "/api/v2/coupons/{id_or_code}/disable");

    request.setPathParam("id_or_code", idOrCode);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(this.requestCtx, CouponSerializer.parse, requestOptions);
  }

  /**
   * Enable a coupon
   *
   * Redeemable again, unless it is expired, used up or archived. Enabling an enabled coupon
   * changes nothing.
   */
  public enable(
    idOrCode: string,
    options?: CouponsEnableOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Coupon> {
    const request = new MeteroidRequest("POST", "/api/v2/coupons/{id_or_code}/enable");

    request.setPathParam("id_or_code", idOrCode);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(this.requestCtx, CouponSerializer.parse, requestOptions);
  }

  /**
   * Unarchive a coupon
   *
   * Refused while a live coupon holds its code.
   */
  public unarchive(
    idOrCode: string,
    options?: CouponsUnarchiveOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Coupon> {
    const request = new MeteroidRequest("POST", "/api/v2/coupons/{id_or_code}/unarchive");

    request.setPathParam("id_or_code", idOrCode);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(this.requestCtx, CouponSerializer.parse, requestOptions);
  }
}
