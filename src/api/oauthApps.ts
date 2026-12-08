// this file is @generated

import {
  type CreateOAuthApp,
  CreateOAuthAppSerializer,
} from "../models/createOAuthApp.js";
import {
  type CreatedOAuthApp,
  CreatedOAuthAppSerializer,
} from "../models/createdOAuthApp.js";
import { type OAuthApp, OAuthAppSerializer } from "../models/oAuthApp.js";
import { type OAuthAppList, OAuthAppListSerializer } from "../models/oAuthAppList.js";
import {
  type OAuthAppSecret,
  OAuthAppSecretSerializer,
} from "../models/oAuthAppSecret.js";
import type { Order } from "../models/order.js";
import type { APIPromise } from "../apiPromise.js";
import { PagePromise } from "../pagination.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `list`. */
export interface OauthAppsListOptions {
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
export interface OauthAppsCreateOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey?: string | undefined;
}

/** The query and header parameters of `rotateSecret`. */
export interface OauthAppsRotateSecretOptions {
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
 * The oauth apps operations, reached through the client's `oauthApps`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class OauthApps {
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /**
   * List OAuth apps
   *
   * Plan feature.
   *
   * The platform's apps, newest first unless `order=asc`.
   *
   * Await it for the first page: the response body, its properties read on the page, with
   * `items`, `hasNextPage()`, `getNextPage()` and `iterPages()`. Or iterate it with `for await`
   * over every item of every page, fetched on demand.
   */
  public list(
    options?: OauthAppsListOptions,
    requestOptions?: RequestOptions
  ): PagePromise<OAuthAppList, OAuthApp> {
    return new PagePromise<OAuthAppList, OAuthApp>(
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
    options?: OauthAppsListOptions,
    requestOptions?: RequestOptions
  ): APIPromise<OAuthAppList> {
    const request = new MeteroidRequest("GET", "/api/v2/oauth-apps");

    request.setQueryParam("limit", options?.limit);
    request.setQueryParam("after", options?.after);
    request.setQueryParam("order", options?.order);
    return request.send(this.requestCtx, OAuthAppListSerializer.parse, requestOptions);
  }

  /**
   * Create an OAuth app
   *
   * Plan feature.
   *
   * Answers the app with its client secret, shown this once. A retry under the same
   * `Idempotency-Key` creates no other app and does not answer the secret again: rotate it.
   */
  public create(
    createOAuthApp: CreateOAuthApp,
    options?: OauthAppsCreateOptions,
    requestOptions?: RequestOptions
  ): APIPromise<CreatedOAuthApp> {
    const request = new MeteroidRequest("POST", "/api/v2/oauth-apps");

    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    request.setBody(CreateOAuthAppSerializer.serialize(createOAuthApp));
    return request.send(this.requestCtx, CreatedOAuthAppSerializer.parse, requestOptions);
  }

  /**
   * Get an OAuth app
   *
   * Plan feature.
   *
   * One of the platform's apps, by id, without its client secret (only its hint).
   */
  public retrieve(id: string, requestOptions?: RequestOptions): APIPromise<OAuthApp> {
    const request = new MeteroidRequest("GET", "/api/v2/oauth-apps/{id}");

    request.setPathParam("id", id);
    return request.send(this.requestCtx, OAuthAppSerializer.parse, requestOptions);
  }

  /**
   * Delete an OAuth app
   *
   * Plan feature.
   *
   * The tokens issued to it stop working.
   */
  public delete(id: string, requestOptions?: RequestOptions): APIPromise<void> {
    const request = new MeteroidRequest("DELETE", "/api/v2/oauth-apps/{id}");

    request.setPathParam("id", id);
    return request.sendNoResponseBody(this.requestCtx, requestOptions);
  }

  /**
   * Rotate an OAuth app's client secret
   *
   * Plan feature.
   *
   * The previous secret stops working at once. Answered this once: a retry under the same
   * `Idempotency-Key` rotates nothing and does not answer the secret again.
   */
  public rotateSecret(
    id: string,
    options?: OauthAppsRotateSecretOptions,
    requestOptions?: RequestOptions
  ): APIPromise<OAuthAppSecret> {
    const request = new MeteroidRequest("POST", "/api/v2/oauth-apps/{id}/rotate-secret");

    request.setPathParam("id", id);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(this.requestCtx, OAuthAppSecretSerializer.parse, requestOptions);
  }
}
