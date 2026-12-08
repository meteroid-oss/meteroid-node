// this file is @generated

import {
  type CreateCreditGrant,
  CreateCreditGrantSerializer,
} from "../models/createCreditGrant.js";
import {
  type CustomerCreditGrant,
  CustomerCreditGrantSerializer,
} from "../models/customerCreditGrant.js";
import {
  type CustomerCreditGrantList,
  CustomerCreditGrantListSerializer,
} from "../models/customerCreditGrantList.js";
import type { GrantStatus } from "../models/grantStatus.js";
import type { APIPromise } from "../apiPromise.js";
import { PagePromise } from "../pagination.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `list`. */
export interface CreditsGrantsListOptions {
  /** Only the grants in this currency (ISO 4217). */
  currency?: string | undefined;
  /** Only the grants in this credit unit (its code); excludes `currency`. */
  creditUnit?: string | undefined;
  /**
   * Only the grants in one of these statuses: repeat the parameter for several
   * (`?status=pending&status=active`).
   */
  status?: GrantStatus[] | undefined;
  /** Only the grants that belong to this subscription, by id or external id. */
  subscription?: string | undefined;
  /** How many items, 1 to 100; 20 by default. */
  limit?: number | undefined;
  /** The `next_cursor` of the previous page; omit it for the first page. Send it back as is, with the same filters and `order`: pages never repeat or skip an item as the list changes. A cursor from another list is refused (`422 validation_failed`, `invalid` at `after`). */
  after?: string | undefined;
}

/** The query and header parameters of `create`. */
export interface CreditsGrantsCreateOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey: string;
}

/**
 * The credits grants operations, reached through the client's `credits.grants`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class CreditsGrants {
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /**
   * List a customer's credit grants
   *
   * Newest first, in every currency and credit unit unless filtered. Paged by cursor: a grant
   * recorded meanwhile is on the first page, and shifts none of the others.
   *
   * Await it for the first page: the response body, its properties read on the page, with
   * `items`, `hasNextPage()`, `getNextPage()` and `iterPages()`. Or iterate it with `for await`
   * over every item of every page, fetched on demand.
   */
  public list(
    idOrExternalId: string,
    options?: CreditsGrantsListOptions,
    requestOptions?: RequestOptions
  ): PagePromise<CustomerCreditGrantList, CustomerCreditGrant> {
    return new PagePromise<CustomerCreditGrantList, CustomerCreditGrant>(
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
    options?: CreditsGrantsListOptions,
    requestOptions?: RequestOptions
  ): APIPromise<CustomerCreditGrantList> {
    const request = new MeteroidRequest(
      "GET",
      "/api/v2/customers/{id_or_external_id}/credit-grants"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setQueryParam("currency", options?.currency);
    request.setQueryParam("credit_unit", options?.creditUnit);
    request.setExplodedQueryParam("status", options?.status);
    request.setQueryParam("subscription", options?.subscription);
    request.setQueryParam("limit", options?.limit);
    request.setQueryParam("after", options?.after);
    return request.send(
      this.requestCtx,
      CustomerCreditGrantListSerializer.parse,
      requestOptions
    );
  }

  /**
   * Grant credit
   *
   * Credit given (`promotional`), or paid for outside of Meteroid (`paid`), without charging or
   * invoicing. Credit pays usage from when it takes effect: usage of a period that ended before it,
   * back-billed later, stays due (back-billed fixed fees are paid). An `Idempotency-Key` is
   * required.
   */
  public create(
    idOrExternalId: string,
    createCreditGrant: CreateCreditGrant,
    options: CreditsGrantsCreateOptions,
    requestOptions?: RequestOptions
  ): APIPromise<CustomerCreditGrant> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/customers/{id_or_external_id}/credit-grants"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setHeaderParam("Idempotency-Key", options.idempotencyKey);
    request.setBody(CreateCreditGrantSerializer.serialize(createCreditGrant));
    return request.send(
      this.requestCtx,
      CustomerCreditGrantSerializer.parse,
      requestOptions
    );
  }

  /**
   * Get a customer's credit grant
   *
   * As the customer's credit grants list it: what is left of it, its state now, what it pays.
   */
  public retrieve(
    idOrExternalId: string,
    id: string,
    requestOptions?: RequestOptions
  ): APIPromise<CustomerCreditGrant> {
    const request = new MeteroidRequest(
      "GET",
      "/api/v2/customers/{id_or_external_id}/credit-grants/{id}"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setPathParam("id", id);
    return request.send(
      this.requestCtx,
      CustomerCreditGrantSerializer.parse,
      requestOptions
    );
  }
}
