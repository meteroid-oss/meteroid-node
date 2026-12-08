// this file is @generated

import {
  type AttributionPreview,
  AttributionPreviewSerializer,
} from "../models/attributionPreview.js";
import { type CreateMetric, CreateMetricSerializer } from "../models/createMetric.js";
import { type Metric, MetricSerializer } from "../models/metric.js";
import { type MetricList, MetricListSerializer } from "../models/metricList.js";
import type { Order } from "../models/order.js";
import {
  type PreviewAttribution,
  PreviewAttributionSerializer,
} from "../models/previewAttribution.js";
import { type UpdateMetric, UpdateMetricSerializer } from "../models/updateMetric.js";
import type { APIPromise } from "../apiPromise.js";
import { PagePromise } from "../pagination.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `list`. */
export interface MetricsListOptions {
  /** Only the metrics of this family, by code or id. */
  family?: string | undefined;
  /** Archived metrics too. */
  includeArchived?: boolean | undefined;
  /** How many items, 1 to 100; 20 by default. */
  limit?: number | undefined;
  /** The `next_cursor` of the previous page; omit it for the first page. Send it back as is, with the same filters and `order`: pages never repeat or skip an item as the list changes. A cursor from another list is refused (`422 validation_failed`, `invalid` at `after`). */
  after?: string | undefined;
  /** `desc`, newest first (the default), or `asc`, oldest first. */
  order?: Order | undefined;
}

/** The query and header parameters of `create`. */
export interface MetricsCreateOptions {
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
export interface MetricsArchiveOptions {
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
export interface MetricsUnarchiveOptions {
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
 * The metrics operations, reached through the client's `metrics`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class Metrics {
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /**
   * List metrics
   *
   * The tenant's metrics newest first unless `order=asc`, paged by cursor; archived ones only with
   * `include_archived`.
   *
   * Await it for the first page: the response body, its properties read on the page, with
   * `items`, `hasNextPage()`, `getNextPage()` and `iterPages()`. Or iterate it with `for await`
   * over every item of every page, fetched on demand.
   */
  public list(
    options?: MetricsListOptions,
    requestOptions?: RequestOptions
  ): PagePromise<MetricList, Metric> {
    return new PagePromise<MetricList, Metric>(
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
    options?: MetricsListOptions,
    requestOptions?: RequestOptions
  ): APIPromise<MetricList> {
    const request = new MeteroidRequest("GET", "/api/v2/metrics");

    request.setQueryParam("family", options?.family);
    request.setQueryParam("include_archived", options?.includeArchived);
    request.setQueryParam("limit", options?.limit);
    request.setQueryParam("after", options?.after);
    request.setQueryParam("order", options?.order);
    return request.send(this.requestCtx, MetricListSerializer.parse, requestOptions);
  }

  /**
   * Create a metric
   *
   * Answers the metric created. Its `code`, `event_code`, `aggregation`, `group_by`, family and
   * product never change after. A taken `code` is refused (`409 code_taken`), as is a
   * `breakdown_by` the organization's plan does not include (`403`).
   */
  public create(
    createMetric: CreateMetric,
    options?: MetricsCreateOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Metric> {
    const request = new MeteroidRequest("POST", "/api/v2/metrics");

    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    request.setBody(CreateMetricSerializer.serialize(createMetric));
    return request.send(this.requestCtx, MetricSerializer.parse, requestOptions);
  }

  /**
   * Get a metric
   *
   * By id or code (its own, not its event code).
   */
  public retrieve(idOrCode: string, requestOptions?: RequestOptions): APIPromise<Metric> {
    const request = new MeteroidRequest("GET", "/api/v2/metrics/{id_or_code}");

    request.setPathParam("id_or_code", idOrCode);
    return request.send(this.requestCtx, MetricSerializer.parse, requestOptions);
  }

  /**
   * Update a metric
   *
   * A JSON merge patch. The code, event code, aggregation, group, family and product never change;
   * the attribution changes the periods not yet finalized.
   */
  public update(
    idOrCode: string,
    updateMetric: UpdateMetric,
    requestOptions?: RequestOptions
  ): APIPromise<Metric> {
    const request = new MeteroidRequest("PATCH", "/api/v2/metrics/{id_or_code}");

    request.setPathParam("id_or_code", idOrCode);
    request.setBody(UpdateMetricSerializer.serialize(updateMetric));
    return request.send(this.requestCtx, MetricSerializer.parse, requestOptions);
  }

  /**
   * Archive a metric
   *
   * Its code stays taken. Archiving an archived metric changes nothing.
   */
  public archive(
    idOrCode: string,
    options?: MetricsArchiveOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Metric> {
    const request = new MeteroidRequest("POST", "/api/v2/metrics/{id_or_code}/archive");

    request.setPathParam("id_or_code", idOrCode);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(this.requestCtx, MetricSerializer.parse, requestOptions);
  }

  /**
   * Preview a metric's attribution
   *
   * Where the last 7 days of its usage would go under `attributed_to`, sampled over 20 customers
   * with subscriptions for a resource, and the draft invoices the change would recompute. Nothing
   * is written.
   */
  public previewAttribution(
    idOrCode: string,
    previewAttribution: PreviewAttribution,
    requestOptions?: RequestOptions
  ): APIPromise<AttributionPreview> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/metrics/{id_or_code}/attribution/preview"
    );

    request.setPathParam("id_or_code", idOrCode);
    request.setBody(PreviewAttributionSerializer.serialize(previewAttribution));
    return request.send(
      this.requestCtx,
      AttributionPreviewSerializer.parse,
      requestOptions
    );
  }

  /**
   * Unarchive a metric
   *
   * Puts it back on the catalog for new uses. Unarchiving a live metric changes nothing.
   */
  public unarchive(
    idOrCode: string,
    options?: MetricsUnarchiveOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Metric> {
    const request = new MeteroidRequest("POST", "/api/v2/metrics/{id_or_code}/unarchive");

    request.setPathParam("id_or_code", idOrCode);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(this.requestCtx, MetricSerializer.parse, requestOptions);
  }
}
