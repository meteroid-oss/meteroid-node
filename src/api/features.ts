// this file is @generated

import { type CreateFeature, CreateFeatureSerializer } from "../models/createFeature.js";
import { type Feature, FeatureSerializer } from "../models/feature.js";
import { type FeatureList, FeatureListSerializer } from "../models/featureList.js";
import type { FeatureStatus } from "../models/featureStatus.js";
import type { LimitCountedBy } from "../models/limitCountedBy.js";
import type { Order } from "../models/order.js";
import { type UpdateFeature, UpdateFeatureSerializer } from "../models/updateFeature.js";
import type { APIPromise } from "../apiPromise.js";
import { PagePromise } from "../pagination.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `list`. */
export interface FeaturesListOptions {
  /** Only the features of this product, by code or id. */
  product?: string | undefined;
  /**
   * Only the features of these statuses (repeatable); archived ones are left out unless
   * asked.
   */
  status?: FeatureStatus[] | undefined;
  /** The archived features too; refused with `status`, which lists `archived` itself. */
  includeArchived?: boolean | undefined;
  /** Only the features applying per this resource type (by code or id), or `customer`. */
  appliesPer?: string | undefined;
  /** Only the limits counted this way: `events`, `app` or `credits`. */
  countedBy?: LimitCountedBy | undefined;
  /** How many items, 1 to 100; 20 by default. */
  limit?: number | undefined;
  /** The `next_cursor` of the previous page; omit it for the first page. Send it back as is, with the same filters and `order`: pages never repeat or skip an item as the list changes. A cursor from another list is refused (`422 validation_failed`, `invalid` at `after`). */
  after?: string | undefined;
  /** `desc`, newest first (the default), or `asc`, oldest first. */
  order?: Order | undefined;
}

/** The query and header parameters of `create`. */
export interface FeaturesCreateOptions {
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
export interface FeaturesArchiveOptions {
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
export interface FeaturesDisableOptions {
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
export interface FeaturesEnableOptions {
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
export interface FeaturesUnarchiveOptions {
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
 * The features operations, reached through the client's `features`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class Features {
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /**
   * List features
   *
   * The tenant's features, newest first unless `order=asc`, paged by cursor: the active and
   * disabled ones, or
   * those of `status` (`archived` to list the archived ones).
   *
   * Await it for the first page: the response body, its properties read on the page, with
   * `items`, `hasNextPage()`, `getNextPage()` and `iterPages()`. Or iterate it with `for await`
   * over every item of every page, fetched on demand.
   */
  public list(
    options?: FeaturesListOptions,
    requestOptions?: RequestOptions
  ): PagePromise<FeatureList, Feature> {
    return new PagePromise<FeatureList, Feature>(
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
    options?: FeaturesListOptions,
    requestOptions?: RequestOptions
  ): APIPromise<FeatureList> {
    const request = new MeteroidRequest("GET", "/api/v2/features");

    request.setQueryParam("product", options?.product);
    request.setExplodedQueryParam("status", options?.status);
    request.setQueryParam("include_archived", options?.includeArchived);
    request.setQueryParam("applies_per", options?.appliesPer);
    request.setQueryParam("counted_by", options?.countedBy);
    request.setQueryParam("limit", options?.limit);
    request.setQueryParam("after", options?.after);
    request.setQueryParam("order", options?.order);
    return request.send(this.requestCtx, FeatureListSerializer.parse, requestOptions);
  }

  /**
   * Create a feature
   *
   * The feature, the managed quantity its limit counts per unit of and its default rows, in one
   * transaction.
   */
  public create(
    createFeature: CreateFeature,
    options?: FeaturesCreateOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Feature> {
    const request = new MeteroidRequest("POST", "/api/v2/features");

    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    request.setBody(CreateFeatureSerializer.serialize(createFeature));
    return request.send(this.requestCtx, FeatureSerializer.parse, requestOptions);
  }

  /**
   * Get a feature
   *
   * By id, or by code: the live feature holding it, else the archived one that had it.
   */
  public retrieve(
    idOrCode: string,
    requestOptions?: RequestOptions
  ): APIPromise<Feature> {
    const request = new MeteroidRequest("GET", "/api/v2/features/{id_or_code}");

    request.setPathParam("id_or_code", idOrCode);
    return request.send(this.requestCtx, FeatureSerializer.parse, requestOptions);
  }

  /**
   * Update a feature
   *
   * A JSON merge patch of the feature as written, its fields, its quantity and its defaults in
   * one transaction. Its type, value type, counting and metric are fixed (`422 invalid` when sent
   * otherwise); an option a row still holds cannot be removed; `applies_per` changes only while
   * the feature has no rows.
   */
  public update(
    idOrCode: string,
    updateFeature: UpdateFeature,
    requestOptions?: RequestOptions
  ): APIPromise<Feature> {
    const request = new MeteroidRequest("PATCH", "/api/v2/features/{id_or_code}");

    request.setPathParam("id_or_code", idOrCode);
    request.setBody(UpdateFeatureSerializer.serialize(updateFeature));
    return request.send(this.requestCtx, FeatureSerializer.parse, requestOptions);
  }

  /**
   * Archive a feature
   *
   * It entitles no one, its code is free for a new feature, and it and its rows are hidden until
   * it is unarchived. Archiving an archived feature changes nothing.
   */
  public archive(
    idOrCode: string,
    options?: FeaturesArchiveOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Feature> {
    const request = new MeteroidRequest("POST", "/api/v2/features/{id_or_code}/archive");

    request.setPathParam("id_or_code", idOrCode);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(this.requestCtx, FeatureSerializer.parse, requestOptions);
  }

  /**
   * Disable a feature
   *
   * It entitles no one; its rows and code stay. Disabling a disabled feature changes nothing.
   */
  public disable(
    idOrCode: string,
    options?: FeaturesDisableOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Feature> {
    const request = new MeteroidRequest("POST", "/api/v2/features/{id_or_code}/disable");

    request.setPathParam("id_or_code", idOrCode);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(this.requestCtx, FeatureSerializer.parse, requestOptions);
  }

  /**
   * Enable a feature
   *
   * A disabled feature entitles again. Enabling an active feature changes nothing.
   */
  public enable(
    idOrCode: string,
    options?: FeaturesEnableOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Feature> {
    const request = new MeteroidRequest("POST", "/api/v2/features/{id_or_code}/enable");

    request.setPathParam("id_or_code", idOrCode);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(this.requestCtx, FeatureSerializer.parse, requestOptions);
  }

  /**
   * Unarchive a feature
   *
   * Active again with its rows. By id, or by the code it had; `409 code_taken` while a live
   * feature holds that code. Unarchiving a feature not archived changes nothing.
   */
  public unarchive(
    idOrCode: string,
    options?: FeaturesUnarchiveOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Feature> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/features/{id_or_code}/unarchive"
    );

    request.setPathParam("id_or_code", idOrCode);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(this.requestCtx, FeatureSerializer.parse, requestOptions);
  }
}
