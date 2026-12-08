// this file is @generated

import { type CreateProduct, CreateProductSerializer } from "../models/createProduct.js";
import type { Order } from "../models/order.js";
import { type Product, ProductSerializer } from "../models/product.js";
import { type ProductList, ProductListSerializer } from "../models/productList.js";
import { type UpdateProduct, UpdateProductSerializer } from "../models/updateProduct.js";
import type { APIPromise } from "../apiPromise.js";
import { PagePromise } from "../pagination.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `list`. */
export interface ProductsListOptions {
  /** Only the products of this family, by code or id. */
  family?: string | undefined;
  /** Archived products too. */
  includeArchived?: boolean | undefined;
  /** How many items, 1 to 100; 20 by default. */
  limit?: number | undefined;
  /** The `next_cursor` of the previous page; omit it for the first page. Send it back as is, with the same filters and `order`: pages never repeat or skip an item as the list changes. A cursor from another list is refused (`422 validation_failed`, `invalid` at `after`). */
  after?: string | undefined;
  /** `desc`, newest first (the default), or `asc`, oldest first. */
  order?: Order | undefined;
}

/** The query and header parameters of `create`. */
export interface ProductsCreateOptions {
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
export interface ProductsArchiveOptions {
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
export interface ProductsUnarchiveOptions {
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
 * The products operations, reached through the client's `products`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class Products {
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /**
   * List products
   *
   * The tenant's products, newest first unless `order=asc`, paged by cursor, narrowed to one
   * `family`. Archived ones are left out unless `include_archived`.
   *
   * Await it for the first page: the response body, its properties read on the page, with
   * `items`, `hasNextPage()`, `getNextPage()` and `iterPages()`. Or iterate it with `for await`
   * over every item of every page, fetched on demand.
   */
  public list(
    options?: ProductsListOptions,
    requestOptions?: RequestOptions
  ): PagePromise<ProductList, Product> {
    return new PagePromise<ProductList, Product>(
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
    options?: ProductsListOptions,
    requestOptions?: RequestOptions
  ): APIPromise<ProductList> {
    const request = new MeteroidRequest("GET", "/api/v2/products");

    request.setQueryParam("family", options?.family);
    request.setQueryParam("include_archived", options?.includeArchived);
    request.setQueryParam("limit", options?.limit);
    request.setQueryParam("after", options?.after);
    request.setQueryParam("order", options?.order);
    return request.send(this.requestCtx, ProductListSerializer.parse, requestOptions);
  }

  /**
   * Create a product
   *
   * In the family named (live), else the tenant's default family. It grants nothing yet: its
   * features are made with `POST /features`, then its entitlements set with
   * `PATCH /products/{id_or_code}`.
   */
  public create(
    createProduct: CreateProduct,
    options?: ProductsCreateOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Product> {
    const request = new MeteroidRequest("POST", "/api/v2/products");

    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    request.setBody(CreateProductSerializer.serialize(createProduct));
    return request.send(this.requestCtx, ProductSerializer.parse, requestOptions);
  }

  /**
   * Get a product
   *
   * By id or code, archived or not, with what it grants.
   */
  public retrieve(
    idOrCode: string,
    requestOptions?: RequestOptions
  ): APIPromise<Product> {
    const request = new MeteroidRequest("GET", "/api/v2/products/{id_or_code}");

    request.setPathParam("id_or_code", idOrCode);
    return request.send(this.requestCtx, ProductSerializer.parse, requestOptions);
  }

  /**
   * Update a product
   *
   * A JSON merge patch; the code never changes.
   */
  public update(
    idOrCode: string,
    updateProduct: UpdateProduct,
    requestOptions?: RequestOptions
  ): APIPromise<Product> {
    const request = new MeteroidRequest("PATCH", "/api/v2/products/{id_or_code}");

    request.setPathParam("id_or_code", idOrCode);
    request.setBody(UpdateProductSerializer.serialize(updateProduct));
    return request.send(this.requestCtx, ProductSerializer.parse, requestOptions);
  }

  /**
   * Archive a product
   *
   * Off the catalog for new charges; the charges billing it keep billing it.
   */
  public archive(
    idOrCode: string,
    options?: ProductsArchiveOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Product> {
    const request = new MeteroidRequest("POST", "/api/v2/products/{id_or_code}/archive");

    request.setPathParam("id_or_code", idOrCode);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(this.requestCtx, ProductSerializer.parse, requestOptions);
  }

  /**
   * Unarchive a product
   *
   * Back on the catalog for new charges. Unarchiving a live product changes nothing.
   */
  public unarchive(
    idOrCode: string,
    options?: ProductsUnarchiveOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Product> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/products/{id_or_code}/unarchive"
    );

    request.setPathParam("id_or_code", idOrCode);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(this.requestCtx, ProductSerializer.parse, requestOptions);
  }
}
