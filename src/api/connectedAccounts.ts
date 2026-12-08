// this file is @generated

import {
  type ConnectedAccount,
  ConnectedAccountSerializer,
} from "../models/connectedAccount.js";
import {
  type ConnectedAccountList,
  ConnectedAccountListSerializer,
} from "../models/connectedAccountList.js";
import type { ConnectionStatus } from "../models/connectionStatus.js";
import {
  type CreateConnectedAccount,
  CreateConnectedAccountSerializer,
} from "../models/createConnectedAccount.js";
import {
  type CreateOnboardingLink,
  CreateOnboardingLinkSerializer,
} from "../models/createOnboardingLink.js";
import {
  type CreatedConnectedAccount,
  CreatedConnectedAccountSerializer,
} from "../models/createdConnectedAccount.js";
import {
  type OnboardingLink,
  OnboardingLinkSerializer,
} from "../models/onboardingLink.js";
import type { Order } from "../models/order.js";
import type { APIPromise } from "../apiPromise.js";
import { PagePromise } from "../pagination.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `list`. */
export interface ConnectedAccountsListOptions {
  /**
   * Only the accounts in one of these statuses: repeat the parameter for several
   * (`?status=pending&status=active`).
   */
  status?: ConnectionStatus[] | undefined;
  /** How many items, 1 to 100; 20 by default. */
  limit?: number | undefined;
  /** The `next_cursor` of the previous page; omit it for the first page. Send it back as is, with the same filters and `order`: pages never repeat or skip an item as the list changes. A cursor from another list is refused (`422 validation_failed`, `invalid` at `after`). */
  after?: string | undefined;
  /** `desc`, newest first (the default), or `asc`, oldest first. */
  order?: Order | undefined;
}

/** The query and header parameters of `create`. */
export interface ConnectedAccountsCreateOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey?: string | undefined;
}

/** The query and header parameters of `createOnboardingLink`. */
export interface ConnectedAccountsCreateOnboardingLinkOptions {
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
 * The connected accounts operations, reached through the client's `connectedAccounts`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class ConnectedAccounts {
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /**
   * List connected accounts
   *
   * Plan feature.
   *
   * The platform's accounts newest first unless `order=asc`, paged in SQL.
   *
   * Await it for the first page: the response body, its properties read on the page, with
   * `items`, `hasNextPage()`, `getNextPage()` and `iterPages()`. Or iterate it with `for await`
   * over every item of every page, fetched on demand.
   */
  public list(
    options?: ConnectedAccountsListOptions,
    requestOptions?: RequestOptions
  ): PagePromise<ConnectedAccountList, ConnectedAccount> {
    return new PagePromise<ConnectedAccountList, ConnectedAccount>(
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
    options?: ConnectedAccountsListOptions,
    requestOptions?: RequestOptions
  ): APIPromise<ConnectedAccountList> {
    const request = new MeteroidRequest("GET", "/api/v2/connected-accounts");

    request.setExplodedQueryParam("status", options?.status);
    request.setQueryParam("limit", options?.limit);
    request.setQueryParam("after", options?.after);
    request.setQueryParam("order", options?.order);
    return request.send(
      this.requestCtx,
      ConnectedAccountListSerializer.parse,
      requestOptions
    );
  }

  /**
   * Create a connected account
   *
   * Plan feature.
   *
   * A pending express account and the link its owner onboards with, which creates its
   * organization. The link is a credential: a retry under the same `Idempotency-Key` creates no
   * other account and does not answer the link again; make a new one with `POST …/onboarding-links`.
   */
  public create(
    createConnectedAccount: CreateConnectedAccount,
    options?: ConnectedAccountsCreateOptions,
    requestOptions?: RequestOptions
  ): APIPromise<CreatedConnectedAccount> {
    const request = new MeteroidRequest("POST", "/api/v2/connected-accounts");

    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    request.setBody(CreateConnectedAccountSerializer.serialize(createConnectedAccount));
    return request.send(
      this.requestCtx,
      CreatedConnectedAccountSerializer.parse,
      requestOptions
    );
  }

  /**
   * Get a connected account
   *
   * Plan feature.
   *
   * One of the platform's accounts, by id, revoked ones included.
   */
  public retrieve(
    id: string,
    requestOptions?: RequestOptions
  ): APIPromise<ConnectedAccount> {
    const request = new MeteroidRequest("GET", "/api/v2/connected-accounts/{id}");

    request.setPathParam("id", id);
    return request.send(
      this.requestCtx,
      ConnectedAccountSerializer.parse,
      requestOptions
    );
  }

  /**
   * Disconnect a connected account
   *
   * Plan feature.
   *
   * The account is revoked and every token issued for its organization stops working; it still
   * reads, `revoked`. Disconnecting a revoked account answers `204` again.
   */
  public disconnect(id: string, requestOptions?: RequestOptions): APIPromise<void> {
    const request = new MeteroidRequest("DELETE", "/api/v2/connected-accounts/{id}");

    request.setPathParam("id", id);
    return request.sendNoResponseBody(this.requestCtx, requestOptions);
  }

  /**
   * Create an onboarding link
   *
   * Plan feature.
   *
   * A new link for the account's owner; any unused one stops working. The body is optional.
   */
  public createOnboardingLink(
    id: string,
    createOnboardingLink: CreateOnboardingLink,
    options?: ConnectedAccountsCreateOnboardingLinkOptions,
    requestOptions?: RequestOptions
  ): APIPromise<OnboardingLink> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/connected-accounts/{id}/onboarding-links"
    );

    request.setPathParam("id", id);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    request.setBody(CreateOnboardingLinkSerializer.serialize(createOnboardingLink));
    return request.send(this.requestCtx, OnboardingLinkSerializer.parse, requestOptions);
  }
}
