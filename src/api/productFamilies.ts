// this file is @generated

import {
  type CreateProductFamily,
  CreateProductFamilySerializer,
} from "../models/createProductFamily.js";
import type { Order } from "../models/order.js";
import { type ProductFamily, ProductFamilySerializer } from "../models/productFamily.js";
import {
  type ProductFamilyList,
  ProductFamilyListSerializer,
} from "../models/productFamilyList.js";
import {
  type UpdateProductFamily,
  UpdateProductFamilySerializer,
} from "../models/updateProductFamily.js";
import type { APIPromise } from "../apiPromise.js";
import { PagePromise } from "../pagination.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `list`. */
export interface ProductFamiliesListOptions {
  /** Archived families too. */
  includeArchived?: boolean | undefined;
  /** How many items, 1 to 100; 20 by default. */
  limit?: number | undefined;
  /** The `next_cursor` of the previous page; omit it for the first page. Send it back as is, with the same filters and `order`: pages never repeat or skip an item as the list changes. A cursor from another list is refused (`422 validation_failed`, `invalid` at `after`). */
  after?: string | undefined;
  /** `desc`, newest first (the default), or `asc`, oldest first. */
  order?: Order | undefined;
}

/** The query and header parameters of `create`. */
export interface ProductFamiliesCreateOptions {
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
export interface ProductFamiliesArchiveOptions {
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
export interface ProductFamiliesUnarchiveOptions {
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
 * The product families operations, reached through the client's `productFamilies`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class ProductFamilies {
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /**
   * List product families
   *
   * The tenant's product families newest first unless `order=asc`, paged by cursor. Archived ones
   * are left out unless `include_archived`.
   *
   * Await it for the first page: the response body, its properties read on the page, with
   * `items`, `hasNextPage()`, `getNextPage()` and `iterPages()`. Or iterate it with `for await`
   * over every item of every page, fetched on demand.
   */
  public list(
    options?: ProductFamiliesListOptions,
    requestOptions?: RequestOptions
  ): PagePromise<ProductFamilyList, ProductFamily> {
    return new PagePromise<ProductFamilyList, ProductFamily>(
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
    options?: ProductFamiliesListOptions,
    requestOptions?: RequestOptions
  ): APIPromise<ProductFamilyList> {
    const request = new MeteroidRequest("GET", "/api/v2/product-families");

    request.setQueryParam("include_archived", options?.includeArchived);
    request.setQueryParam("limit", options?.limit);
    request.setQueryParam("after", options?.after);
    request.setQueryParam("order", options?.order);
    return request.send(
      this.requestCtx,
      ProductFamilyListSerializer.parse,
      requestOptions
    );
  }

  /**
   * Create a product family
   *
   * A new product line, live, taking products, plans and metrics.
   */
  public create(
    createProductFamily: CreateProductFamily,
    options?: ProductFamiliesCreateOptions,
    requestOptions?: RequestOptions
  ): APIPromise<ProductFamily> {
    const request = new MeteroidRequest("POST", "/api/v2/product-families");

    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    request.setBody(CreateProductFamilySerializer.serialize(createProductFamily));
    return request.send(this.requestCtx, ProductFamilySerializer.parse, requestOptions);
  }

  /**
   * Get a product family
   *
   * By id or code, archived or not.
   */
  public retrieve(
    idOrCode: string,
    requestOptions?: RequestOptions
  ): APIPromise<ProductFamily> {
    const request = new MeteroidRequest("GET", "/api/v2/product-families/{id_or_code}");

    request.setPathParam("id_or_code", idOrCode);
    return request.send(this.requestCtx, ProductFamilySerializer.parse, requestOptions);
  }

  /**
   * Update a product family
   *
   * A JSON merge patch of its name; the code never changes.
   */
  public update(
    idOrCode: string,
    updateProductFamily: UpdateProductFamily,
    requestOptions?: RequestOptions
  ): APIPromise<ProductFamily> {
    const request = new MeteroidRequest("PATCH", "/api/v2/product-families/{id_or_code}");

    request.setPathParam("id_or_code", idOrCode);
    request.setBody(UpdateProductFamilySerializer.serialize(updateProductFamily));
    return request.send(this.requestCtx, ProductFamilySerializer.parse, requestOptions);
  }

  /**
   * Archive a product family
   *
   * Off the catalog for new products, plans and metrics; what is in it keeps selling and
   * billing, and its pricing page is still read.
   */
  public archive(
    idOrCode: string,
    options?: ProductFamiliesArchiveOptions,
    requestOptions?: RequestOptions
  ): APIPromise<ProductFamily> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/product-families/{id_or_code}/archive"
    );

    request.setPathParam("id_or_code", idOrCode);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(this.requestCtx, ProductFamilySerializer.parse, requestOptions);
  }

  /**
   * Unarchive a product family
   *
   * It takes new products, plans and metrics again. Unarchiving a live family changes nothing.
   */
  public unarchive(
    idOrCode: string,
    options?: ProductFamiliesUnarchiveOptions,
    requestOptions?: RequestOptions
  ): APIPromise<ProductFamily> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/product-families/{id_or_code}/unarchive"
    );

    request.setPathParam("id_or_code", idOrCode);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(this.requestCtx, ProductFamilySerializer.parse, requestOptions);
  }
}
