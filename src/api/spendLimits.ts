// this file is @generated

import {
  type CreateSpendLimit,
  CreateSpendLimitSerializer,
} from "../models/createSpendLimit.js";
import type { Order } from "../models/order.js";
import { type SpendLimit, SpendLimitSerializer } from "../models/spendLimit.js";
import {
  type SpendLimitList,
  SpendLimitListSerializer,
} from "../models/spendLimitList.js";
import {
  type UpdateSpendLimit,
  UpdateSpendLimitSerializer,
} from "../models/updateSpendLimit.js";
import type { APIPromise } from "../apiPromise.js";
import { PagePromise } from "../pagination.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `list`. */
export interface SpendLimitsListOptions {
  /** Archived limits too; false by default. */
  includeArchived?: boolean | undefined;
  /** How many items, 1 to 100; 20 by default. */
  limit?: number | undefined;
  /** The `next_cursor` of the previous page; omit it for the first page. Send it back as is, with the same filters and `order`: pages never repeat or skip an item as the list changes. A cursor from another list is refused (`422 validation_failed`, `invalid` at `after`). */
  after?: string | undefined;
  /** `desc`, newest first (the default), or `asc`, oldest first. */
  order?: Order | undefined;
}

/** The query and header parameters of `create`. */
export interface SpendLimitsCreateOptions {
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
export interface SpendLimitsArchiveOptions {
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
export interface SpendLimitsUnarchiveOptions {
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
 * The spend limits operations, reached through the client's `spendLimits`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class SpendLimits {
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /**
   * List a customer's spend limits
   *
   * Plan feature.
   *
   * Newest first unless `order=asc`, with the usage charges of the customer's current billing
   * periods. Archived ones are left out unless asked.
   *
   * Await it for the first page: the response body, its properties read on the page, with
   * `items`, `hasNextPage()`, `getNextPage()` and `iterPages()`. Or iterate it with `for await`
   * over every item of every page, fetched on demand.
   */
  public list(
    idOrExternalId: string,
    options?: SpendLimitsListOptions,
    requestOptions?: RequestOptions
  ): PagePromise<SpendLimitList, SpendLimit> {
    return new PagePromise<SpendLimitList, SpendLimit>(
      {
        style: "cursor",
        items: (page) => page.data,
        hasMore: (page) => page.hasMore,
        nextCursor: (page) => page.nextCursor,
        fetch: (cursor) =>
          this.#list(
            idOrExternalId,
            cursor === undefined ? options : { ...options, after: cursor },
            requestOptions
          ),
      },
      options?.after
    );
  }

  #list(
    idOrExternalId: string,
    options?: SpendLimitsListOptions,
    requestOptions?: RequestOptions
  ): APIPromise<SpendLimitList> {
    const request = new MeteroidRequest(
      "GET",
      "/api/v2/customers/{id_or_external_id}/spend-limits"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setQueryParam("include_archived", options?.includeArchived);
    request.setQueryParam("limit", options?.limit);
    request.setQueryParam("after", options?.after);
    request.setQueryParam("order", options?.order);
    return request.send(this.requestCtx, SpendLimitListSerializer.parse, requestOptions);
  }

  /**
   * Create a spend limit
   *
   * Plan feature.
   *
   * Alerts on the customer's usage charges in one currency, at percentages of an amount, by
   * webhook and, when `notify_customer`, by email to the customer.
   */
  public create(
    idOrExternalId: string,
    createSpendLimit: CreateSpendLimit,
    options?: SpendLimitsCreateOptions,
    requestOptions?: RequestOptions
  ): APIPromise<SpendLimit> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/customers/{id_or_external_id}/spend-limits"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    request.setBody(CreateSpendLimitSerializer.serialize(createSpendLimit));
    return request.send(this.requestCtx, SpendLimitSerializer.parse, requestOptions);
  }

  /**
   * Get a spend limit
   *
   * Plan feature.
   *
   * As the customer's limits list it; an archived one too.
   */
  public retrieve(
    idOrExternalId: string,
    id: string,
    requestOptions?: RequestOptions
  ): APIPromise<SpendLimit> {
    const request = new MeteroidRequest(
      "GET",
      "/api/v2/customers/{id_or_external_id}/spend-limits/{id}"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setPathParam("id", id);
    return request.send(this.requestCtx, SpendLimitSerializer.parse, requestOptions);
  }

  /**
   * Update a spend limit
   *
   * Plan feature.
   *
   * A merge patch of its amount, thresholds, action or `notify_customer`. Send the `version` you
   * read as `expected_version`: a limit changed since, for instance by the customer, is refused
   * with 409.
   */
  public update(
    idOrExternalId: string,
    id: string,
    updateSpendLimit: UpdateSpendLimit,
    requestOptions?: RequestOptions
  ): APIPromise<SpendLimit> {
    const request = new MeteroidRequest(
      "PATCH",
      "/api/v2/customers/{id_or_external_id}/spend-limits/{id}"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setPathParam("id", id);
    request.setBody(UpdateSpendLimitSerializer.serialize(updateSpendLimit));
    return request.send(this.requestCtx, SpendLimitSerializer.parse, requestOptions);
  }

  /**
   * Archive a spend limit
   *
   * Plan feature.
   *
   * It stops alerting; a reached one sends `spend_limit.cleared`. Archiving an archived limit
   * answers it unchanged.
   */
  public archive(
    idOrExternalId: string,
    id: string,
    options?: SpendLimitsArchiveOptions,
    requestOptions?: RequestOptions
  ): APIPromise<SpendLimit> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/customers/{id_or_external_id}/spend-limits/{id}/archive"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setPathParam("id", id);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(this.requestCtx, SpendLimitSerializer.parse, requestOptions);
  }

  /**
   * Unarchive a spend limit
   *
   * Plan feature.
   *
   * It alerts again, from its current spend. Unarchiving a live limit answers it unchanged; a
   * live limit in the same currency set by the same party refuses it (`409`).
   */
  public unarchive(
    idOrExternalId: string,
    id: string,
    options?: SpendLimitsUnarchiveOptions,
    requestOptions?: RequestOptions
  ): APIPromise<SpendLimit> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/customers/{id_or_external_id}/spend-limits/{id}/unarchive"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setPathParam("id", id);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(this.requestCtx, SpendLimitSerializer.parse, requestOptions);
  }
}
