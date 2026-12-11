// this file is @generated

import {
  type AcceptFeatureRequest,
  AcceptFeatureRequestSerializer,
} from "../models/acceptFeatureRequest.js";
import {
  type CreateFeatureRequest,
  CreateFeatureRequestSerializer,
} from "../models/createFeatureRequest.js";
import {
  type DeclineFeatureRequest,
  DeclineFeatureRequestSerializer,
} from "../models/declineFeatureRequest.js";
import {
  type FeatureRequest,
  FeatureRequestSerializer,
} from "../models/featureRequest.js";
import {
  type FeatureRequestList,
  FeatureRequestListSerializer,
} from "../models/featureRequestList.js";
import type { FeatureRequestStatus } from "../models/featureRequestStatus.js";
import type { Order } from "../models/order.js";
import type { APIPromise } from "../apiPromise.js";
import { PagePromise } from "../pagination.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `list`. */
export interface FeatureRequestsListOptions {
  /** Only those in one of these statuses: repeat the parameter for several. */
  status?: FeatureRequestStatus[] | undefined;
  /** Only the customer's (id or external id). */
  customer?: string | undefined;
  /** Only those asking for this feature (code or id). */
  feature?: string | undefined;
  /** Only those asking for this plan (code or id). */
  plan?: string | undefined;
  /** Only those asking for this add-on (code or id). */
  addOn?: string | undefined;
  /** Only those asking for this product (code or id). */
  product?: string | undefined;
  /** How many items, 1 to 100; 20 by default. */
  limit?: number | undefined;
  /** The `next_cursor` of the previous page; omit it for the first page. Send it back as is, with the same filters and `order`: pages never repeat or skip an item as the list changes. A cursor from another list is refused (`422 validation_failed`, `invalid` at `after`). */
  after?: string | undefined;
  /** `desc`, newest first (the default), or `asc`, oldest first. */
  order?: Order | undefined;
}

/** The query and header parameters of `create`. */
export interface FeatureRequestsCreateOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey?: string | undefined;
}

/** The query and header parameters of `accept`. */
export interface FeatureRequestsAcceptOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey?: string | undefined;
}

/** The query and header parameters of `decline`. */
export interface FeatureRequestsDeclineOptions {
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
 * The feature requests operations, reached through the client's `featureRequests`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class FeatureRequests {
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /**
   * List feature requests
   *
   * Plan feature.
   *
   * Newest first unless `order=asc`; filter by status, customer or feature.
   *
   * Await it for the first page: the response body, its properties read on the page, with
   * `items`, `hasNextPage()`, `getNextPage()` and `iterPages()`. Or iterate it with `for await`
   * over every item of every page, fetched on demand.
   */
  public list(
    options?: FeatureRequestsListOptions,
    requestOptions?: RequestOptions
  ): PagePromise<FeatureRequestList, FeatureRequest> {
    return new PagePromise<FeatureRequestList, FeatureRequest>(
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
    options?: FeatureRequestsListOptions,
    requestOptions?: RequestOptions
  ): APIPromise<FeatureRequestList> {
    const request = new MeteroidRequest("GET", "/api/v2/feature-requests");

    request.setExplodedQueryParam("status", options?.status);
    request.setQueryParam("customer", options?.customer);
    request.setQueryParam("feature", options?.feature);
    request.setQueryParam("plan", options?.plan);
    request.setQueryParam("add_on", options?.addOn);
    request.setQueryParam("product", options?.product);
    request.setQueryParam("limit", options?.limit);
    request.setQueryParam("after", options?.after);
    request.setQueryParam("order", options?.order);
    return request.send(
      this.requestCtx,
      FeatureRequestListSerializer.parse,
      requestOptions
    );
  }

  /**
   * Create a feature request
   *
   * Plan feature.
   *
   * A customer asks for features (access, a trial with `trial_days`, or more of a limit with
   * `value`), a plan, an add-on or a product. It lands on the customer, open, and sends
   * `feature_request.created`.
   */
  public create(
    createFeatureRequest: CreateFeatureRequest,
    options?: FeatureRequestsCreateOptions,
    requestOptions?: RequestOptions
  ): APIPromise<FeatureRequest> {
    const request = new MeteroidRequest("POST", "/api/v2/feature-requests");

    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    request.setBody(CreateFeatureRequestSerializer.serialize(createFeatureRequest));
    return request.send(this.requestCtx, FeatureRequestSerializer.parse, requestOptions);
  }

  /**
   * Get a feature request
   *
   * Plan feature.
   */
  public retrieve(
    id: string,
    requestOptions?: RequestOptions
  ): APIPromise<FeatureRequest> {
    const request = new MeteroidRequest("GET", "/api/v2/feature-requests/{id}");

    request.setPathParam("id", id);
    return request.send(this.requestCtx, FeatureRequestSerializer.parse, requestOptions);
  }

  /**
   * Accept a feature request
   *
   * Plan feature.
   *
   * Grants a customer override per feature in `grants` (every feature as asked when left out)
   * and sends `feature_request.resolved`. The customer is emailed only with `notify_customer`.
   */
  public accept(
    id: string,
    acceptFeatureRequest: AcceptFeatureRequest,
    options?: FeatureRequestsAcceptOptions,
    requestOptions?: RequestOptions
  ): APIPromise<FeatureRequest> {
    const request = new MeteroidRequest("POST", "/api/v2/feature-requests/{id}/accept");

    request.setPathParam("id", id);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    request.setBody(AcceptFeatureRequestSerializer.serialize(acceptFeatureRequest));
    return request.send(this.requestCtx, FeatureRequestSerializer.parse, requestOptions);
  }

  /**
   * Decline a feature request
   *
   * Plan feature.
   *
   * Sends `feature_request.resolved`. The customer is emailed only with `notify_customer`.
   */
  public decline(
    id: string,
    declineFeatureRequest: DeclineFeatureRequest,
    options?: FeatureRequestsDeclineOptions,
    requestOptions?: RequestOptions
  ): APIPromise<FeatureRequest> {
    const request = new MeteroidRequest("POST", "/api/v2/feature-requests/{id}/decline");

    request.setPathParam("id", id);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    request.setBody(DeclineFeatureRequestSerializer.serialize(declineFeatureRequest));
    return request.send(this.requestCtx, FeatureRequestSerializer.parse, requestOptions);
  }
}
