// this file is @generated

import type { EventType } from "../models/eventType.js";
import { type WebhookEvent, WebhookEventSerializer } from "../models/webhookEvent.js";
import {
  type WebhookEventList,
  WebhookEventListSerializer,
} from "../models/webhookEventList.js";
import type { APIPromise } from "../apiPromise.js";
import { PagePromise } from "../pagination.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `list`. */
export interface WebhooksEventsListOptions {
  /** How many items, 1 to 100; 20 by default. */
  limit?: number | undefined;
  /**
   * The `next_cursor` of the previous page; omit it for the first page. Send it back as is, with the same filters and `order`: pages never repeat or skip an item as the list changes. A cursor from another list is refused (`422 validation_failed`, `invalid` at `after`). Here a cursor expires with its event, after 30
   * days by default.
   */
  after?: string | undefined;
  /**
   * Only the events of these types: repeat the parameter for several
   * (`?type=invoice.paid&type=invoice.voided`).
   */
  type?: EventType[] | undefined;
}

/**
 * The webhooks events operations, reached through the client's `webhooks.events`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class WebhooksEvents {
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /**
   * List events
   *
   * Every payload sent to your v2 endpoints in the last 30 days (`WEBHOOK_RETENTION_DAYS` when
   * self-hosted), newest first, exactly as sent: to catch up after an outage. Events no endpoint
   * subscribed to, v1-only events and test events are not kept. Needs an unrestricted key.
   *
   * Await it for the first page: the response body, its properties read on the page, with
   * `items`, `hasNextPage()`, `getNextPage()` and `iterPages()`. Or iterate it with `for await`
   * over every item of every page, fetched on demand.
   */
  public list(
    options?: WebhooksEventsListOptions,
    requestOptions?: RequestOptions
  ): PagePromise<WebhookEventList, WebhookEvent> {
    return new PagePromise<WebhookEventList, WebhookEvent>(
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
    options?: WebhooksEventsListOptions,
    requestOptions?: RequestOptions
  ): APIPromise<WebhookEventList> {
    const request = new MeteroidRequest("GET", "/api/v2/webhooks/events");

    request.setQueryParam("limit", options?.limit);
    request.setQueryParam("after", options?.after);
    request.setExplodedQueryParam("type", options?.type);
    return request.send(
      this.requestCtx,
      WebhookEventListSerializer.parse,
      requestOptions
    );
  }

  /**
   * Get an event
   *
   * Its payload exactly as its endpoints at a v2 version received it, while it is kept. Needs an
   * unrestricted key.
   */
  public retrieve(id: string, requestOptions?: RequestOptions): APIPromise<WebhookEvent> {
    const request = new MeteroidRequest("GET", "/api/v2/webhooks/events/{id}");

    request.setPathParam("id", id);
    return request.send(this.requestCtx, WebhookEventSerializer.parse, requestOptions);
  }
}
