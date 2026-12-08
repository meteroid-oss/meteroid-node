// this file is @generated

import {
  type CreateWebhookEndpoint,
  CreateWebhookEndpointSerializer,
} from "../models/createWebhookEndpoint.js";
import {
  type CreatedWebhookEndpoint,
  CreatedWebhookEndpointSerializer,
} from "../models/createdWebhookEndpoint.js";
import type { DeliveryStatus } from "../models/deliveryStatus.js";
import type { Order } from "../models/order.js";
import {
  type UpdateWebhookEndpoint,
  UpdateWebhookEndpointSerializer,
} from "../models/updateWebhookEndpoint.js";
import {
  type WebhookDelivery,
  WebhookDeliverySerializer,
} from "../models/webhookDelivery.js";
import {
  type WebhookDeliveryList,
  WebhookDeliveryListSerializer,
} from "../models/webhookDeliveryList.js";
import {
  type WebhookEndpoint,
  WebhookEndpointSerializer,
} from "../models/webhookEndpoint.js";
import {
  type WebhookEndpointList,
  WebhookEndpointListSerializer,
} from "../models/webhookEndpointList.js";
import { type WebhookSecret, WebhookSecretSerializer } from "../models/webhookSecret.js";
import type { APIPromise } from "../apiPromise.js";
import { PagePromise } from "../pagination.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `list`. */
export interface WebhooksEndpointsListOptions {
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

/** The query and header parameters of `create`. */
export interface WebhooksEndpointsCreateOptions {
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
export interface WebhooksEndpointsArchiveOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey?: string | undefined;
}

/** The query and header parameters of `listDeliveries`. */
export interface WebhooksEndpointsListDeliveriesOptions {
  /** How many items, 1 to 100; 20 by default. */
  limit?: number | undefined;
  /**
   * The `next_cursor` of the previous page; omit it for the first page. Send it back as is, with the same filters and `order`: pages never repeat or skip an item as the list changes. A cursor from another list is refused (`422 validation_failed`, `invalid` at `after`). Here a cursor expires with its delivery, purged
   * after 30 days by default (`WEBHOOK_RETENTION_DAYS` when self-hosted, 2 at least).
   */
  after?: string | undefined;
  /**
   * Only the deliveries in one of these states: repeat the parameter for several
   * (`?status=pending&status=failed`).
   */
  status?: DeliveryStatus[] | undefined;
}

/** The query and header parameters of `rotateSecret`. */
export interface WebhooksEndpointsRotateSecretOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey?: string | undefined;
}

/** The query and header parameters of `test`. */
export interface WebhooksEndpointsTestOptions {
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
 * The webhooks endpoints operations, reached through the client's `webhooks.endpoints`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class WebhooksEndpoints {
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /**
   * List webhook endpoints
   *
   * The tenant's endpoints, newest first unless `order=asc`, paged by cursor (a tenant has 50 at
   * most).
   *
   * Await it for the first page: the response body, its properties read on the page, with
   * `items`, `hasNextPage()`, `getNextPage()` and `iterPages()`. Or iterate it with `for await`
   * over every item of every page, fetched on demand.
   */
  public list(
    options?: WebhooksEndpointsListOptions,
    requestOptions?: RequestOptions
  ): PagePromise<WebhookEndpointList, WebhookEndpoint> {
    return new PagePromise<WebhookEndpointList, WebhookEndpoint>(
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
    options?: WebhooksEndpointsListOptions,
    requestOptions?: RequestOptions
  ): APIPromise<WebhookEndpointList> {
    const request = new MeteroidRequest("GET", "/api/v2/webhooks/endpoints");

    request.setQueryParam("limit", options?.limit);
    request.setQueryParam("after", options?.after);
    request.setQueryParam("order", options?.order);
    return request.send(
      this.requestCtx,
      WebhookEndpointListSerializer.parse,
      requestOptions
    );
  }

  /**
   * Create a webhook endpoint
   *
   * Answers the endpoint with its signing secret. A retry under the same `Idempotency-Key` does
   * not create another, and answers `409 idempotency_response_not_kept` naming it, never the
   * secret again: read it with `GET …/secret`. Its
   * `api_version` is the request's `Meteroid-Version`, or the latest version when the request
   * sends none: its payloads keep that shape until it is changed.
   */
  public create(
    createWebhookEndpoint: CreateWebhookEndpoint,
    options?: WebhooksEndpointsCreateOptions,
    requestOptions?: RequestOptions
  ): APIPromise<CreatedWebhookEndpoint> {
    const request = new MeteroidRequest("POST", "/api/v2/webhooks/endpoints");

    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    request.setBody(CreateWebhookEndpointSerializer.serialize(createWebhookEndpoint));
    return request.send(
      this.requestCtx,
      CreatedWebhookEndpointSerializer.parse,
      requestOptions
    );
  }

  /**
   * Get a webhook endpoint
   *
   * An archived endpoint is not found. Its signing secret is read with `GET …/secret`.
   */
  public retrieve(
    id: string,
    requestOptions?: RequestOptions
  ): APIPromise<WebhookEndpoint> {
    const request = new MeteroidRequest("GET", "/api/v2/webhooks/endpoints/{id}");

    request.setPathParam("id", id);
    return request.send(this.requestCtx, WebhookEndpointSerializer.parse, requestOptions);
  }

  /**
   * Update a webhook endpoint
   *
   * A JSON merge patch. Enabling an endpoint again (`disabled: false`) resets its failure count;
   * one whose sensitive header has no value cannot be enabled. `api_version` pins its payloads to
   * another published version: the events after the patch are rendered at it, those already
   * queued keep the shape they were rendered in.
   */
  public update(
    id: string,
    updateWebhookEndpoint: UpdateWebhookEndpoint,
    requestOptions?: RequestOptions
  ): APIPromise<WebhookEndpoint> {
    const request = new MeteroidRequest("PATCH", "/api/v2/webhooks/endpoints/{id}");

    request.setPathParam("id", id);
    request.setBody(UpdateWebhookEndpointSerializer.serialize(updateWebhookEndpoint));
    return request.send(this.requestCtx, WebhookEndpointSerializer.parse, requestOptions);
  }

  /**
   * Archive a webhook endpoint
   *
   * It receives nothing from then on: its pending deliveries are cancelled, and it is no longer
   * read, listed or counted against the tenant's 50. Answers the endpoint archived; archiving is
   * final.
   */
  public archive(
    id: string,
    options?: WebhooksEndpointsArchiveOptions,
    requestOptions?: RequestOptions
  ): APIPromise<WebhookEndpoint> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/webhooks/endpoints/{id}/archive"
    );

    request.setPathParam("id", id);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(this.requestCtx, WebhookEndpointSerializer.parse, requestOptions);
  }

  /**
   * List a webhook endpoint's deliveries
   *
   * Newest first, paged by cursor; narrowed to some `status`es.
   *
   * Await it for the first page: the response body, its properties read on the page, with
   * `items`, `hasNextPage()`, `getNextPage()` and `iterPages()`. Or iterate it with `for await`
   * over every item of every page, fetched on demand.
   */
  public listDeliveries(
    id: string,
    options?: WebhooksEndpointsListDeliveriesOptions,
    requestOptions?: RequestOptions
  ): PagePromise<WebhookDeliveryList, WebhookDelivery> {
    return new PagePromise<WebhookDeliveryList, WebhookDelivery>(
      {
        style: "cursor",
        items: (page) => page.data,
        hasMore: (page) => page.hasMore,
        nextCursor: (page) => page.nextCursor,
        fetch: (cursor) =>
          this.#listDeliveries(
            id,
            cursor === undefined ? options : { ...options, after: cursor },
            requestOptions
          ),
      },
      options?.after
    );
  }

  #listDeliveries(
    id: string,
    options?: WebhooksEndpointsListDeliveriesOptions,
    requestOptions?: RequestOptions
  ): APIPromise<WebhookDeliveryList> {
    const request = new MeteroidRequest(
      "GET",
      "/api/v2/webhooks/endpoints/{id}/deliveries"
    );

    request.setPathParam("id", id);
    request.setQueryParam("limit", options?.limit);
    request.setQueryParam("after", options?.after);
    request.setExplodedQueryParam("status", options?.status);
    return request.send(
      this.requestCtx,
      WebhookDeliveryListSerializer.parse,
      requestOptions
    );
  }

  /**
   * Rotate a webhook endpoint's signing secret
   *
   * The secret it replaces signs beside the new one for 24 hours, as does every secret rotated
   * out within those 24 hours, so a consumer rolls over without dropping events however often it
   * rotates (10 such secrets at most: past that, rotate again once the oldest expires). A retry
   * under the same `Idempotency-Key` rotates once and does not answer the secret again: read it
   * with `GET …/secret`.
   */
  public rotateSecret(
    id: string,
    options?: WebhooksEndpointsRotateSecretOptions,
    requestOptions?: RequestOptions
  ): APIPromise<WebhookSecret> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/webhooks/endpoints/{id}/rotate-secret"
    );

    request.setPathParam("id", id);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(this.requestCtx, WebhookSecretSerializer.parse, requestOptions);
  }

  /**
   * Get a webhook endpoint's signing secret
   *
   * The current secret, the one a delivery's first signature is made with. A secret rotated out
   * within the last 24 hours still signs beside it but is not read back.
   */
  public retrieveSecret(
    id: string,
    requestOptions?: RequestOptions
  ): APIPromise<WebhookSecret> {
    const request = new MeteroidRequest("GET", "/api/v2/webhooks/endpoints/{id}/secret");

    request.setPathParam("id", id);
    return request.send(this.requestCtx, WebhookSecretSerializer.parse, requestOptions);
  }

  /**
   * Send a test event
   *
   * Queues one `webhook.test` event for the endpoint at once, signed as every delivery is: in
   * v2's envelope `{id, type, created_at, api_version, data: {endpoint}}` for an endpoint at a v2
   * version, in v1's payload for one created through v1. Its delivery is `manual`, read and
   * resent as any other; it is never listed among the events. Refused while the endpoint is
   * disabled.
   */
  public test(
    id: string,
    options?: WebhooksEndpointsTestOptions,
    requestOptions?: RequestOptions
  ): APIPromise<WebhookDelivery> {
    const request = new MeteroidRequest("POST", "/api/v2/webhooks/endpoints/{id}/test");

    request.setPathParam("id", id);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(this.requestCtx, WebhookDeliverySerializer.parse, requestOptions);
  }
}
