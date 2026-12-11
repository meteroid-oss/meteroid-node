// this file is @generated

import type { UsageEvent } from "../models/usageEvent.js";
import {
  type UsageEventList,
  UsageEventListSerializer,
} from "../models/usageEventList.js";
import type { APIPromise } from "../apiPromise.js";
import { PagePromise } from "../pagination.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `listForCustomer`. */
export interface UsageEventsListForCustomerOptions {
  /** The metric, by code (or id). */
  metric: string;
  /** The start, inclusive: a date or an RFC 3339 date-time. */
  from: string;
  /** The end, exclusive; at most 93 days after `from`. */
  to: string;
  /** How many events, 1 to 100; 20 by default. */
  limit?: number | undefined;
  /** The `next_cursor` of the previous page; omit it for the first page. Send it back as is, with the same filters and `order`: pages never repeat or skip an item as the list changes. A cursor from another list is refused (`422 validation_failed`, `invalid` at `after`). */
  after?: string | undefined;
}

/** The query and header parameters of `listForSubscription`. */
export interface UsageEventsListForSubscriptionOptions {
  /** The metric, by code (or id). */
  metric: string;
  /** The start, inclusive: a date or an RFC 3339 date-time. */
  from: string;
  /** The end, exclusive; at most 93 days after `from`. */
  to: string;
  /** How many events, 1 to 100; 20 by default. */
  limit?: number | undefined;
  /** The `next_cursor` of the previous page; omit it for the first page. Send it back as is, with the same filters and `order`: pages never repeat or skip an item as the list changes. A cursor from another list is refused (`422 validation_failed`, `invalid` at `after`). */
  after?: string | undefined;
}

/**
 * The usage events operations, reached through the client's `usage.events`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class UsageEvents {
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /**
   * List a customer's usage events
   *
   * Plan feature.
   *
   * One metric's events, oldest first, paged by cursor, each with the units it adds and its cost
   * at the price in force. At most 93 days.
   *
   * Await it for the first page: the response body, its properties read on the page, with
   * `items`, `hasNextPage()`, `getNextPage()` and `iterPages()`. Or iterate it with `for await`
   * over every item of every page, fetched on demand.
   */
  public listForCustomer(
    idOrExternalId: string,
    options: UsageEventsListForCustomerOptions,
    requestOptions?: RequestOptions
  ): PagePromise<UsageEventList, UsageEvent> {
    return new PagePromise<UsageEventList, UsageEvent>(
      {
        style: "cursor",
        items: (page) => page.data,
        hasMore: (page) => page.hasMore,
        nextCursor: (page) => page.nextCursor,
        fetch: (cursor) =>
          this.#listForCustomer(
            idOrExternalId,
            cursor === undefined ? options : { ...options, after: cursor },
            requestOptions
          ),
      },
      options?.after
    );
  }

  #listForCustomer(
    idOrExternalId: string,
    options: UsageEventsListForCustomerOptions,
    requestOptions?: RequestOptions
  ): APIPromise<UsageEventList> {
    const request = new MeteroidRequest(
      "GET",
      "/api/v2/customers/{id_or_external_id}/usage/events"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setQueryParam("metric", options.metric);
    request.setQueryParam("from", options.from);
    request.setQueryParam("to", options.to);
    request.setQueryParam("limit", options?.limit);
    request.setQueryParam("after", options?.after);
    return request.send(this.requestCtx, UsageEventListSerializer.parse, requestOptions);
  }

  /**
   * List a subscription's usage events
   *
   * Plan feature.
   *
   * The events of one metric the subscription bills, oldest first, paged by cursor: with a usage
   * filter, the customer's events matching it; without, those no other subscription's filter
   * claims. At most 93 days.
   *
   * Await it for the first page: the response body, its properties read on the page, with
   * `items`, `hasNextPage()`, `getNextPage()` and `iterPages()`. Or iterate it with `for await`
   * over every item of every page, fetched on demand.
   */
  public listForSubscription(
    idOrExternalId: string,
    options: UsageEventsListForSubscriptionOptions,
    requestOptions?: RequestOptions
  ): PagePromise<UsageEventList, UsageEvent> {
    return new PagePromise<UsageEventList, UsageEvent>(
      {
        style: "cursor",
        items: (page) => page.data,
        hasMore: (page) => page.hasMore,
        nextCursor: (page) => page.nextCursor,
        fetch: (cursor) =>
          this.#listForSubscription(
            idOrExternalId,
            cursor === undefined ? options : { ...options, after: cursor },
            requestOptions
          ),
      },
      options?.after
    );
  }

  #listForSubscription(
    idOrExternalId: string,
    options: UsageEventsListForSubscriptionOptions,
    requestOptions?: RequestOptions
  ): APIPromise<UsageEventList> {
    const request = new MeteroidRequest(
      "GET",
      "/api/v2/subscriptions/{id_or_external_id}/usage/events"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setQueryParam("metric", options.metric);
    request.setQueryParam("from", options.from);
    request.setQueryParam("to", options.to);
    request.setQueryParam("limit", options?.limit);
    request.setQueryParam("after", options?.after);
    return request.send(this.requestCtx, UsageEventListSerializer.parse, requestOptions);
  }
}
