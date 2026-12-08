// this file is @generated

import {
  type InvoicingEntity,
  InvoicingEntitySerializer,
} from "../models/invoicingEntity.js";
import {
  type InvoicingEntityList,
  InvoicingEntityListSerializer,
} from "../models/invoicingEntityList.js";
import type { Order } from "../models/order.js";
import type { APIPromise } from "../apiPromise.js";
import { PagePromise } from "../pagination.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `list`. */
export interface InvoicingEntitiesListOptions {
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

/**
 * The invoicing entities operations, reached through the client's `invoicingEntities`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class InvoicingEntities {
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /**
   * List invoicing entities
   *
   * The tenant's invoicing entities, newest first unless `order=asc`, paged by cursor. Read only:
   * they are created and configured in the dashboard.
   *
   * Await it for the first page: the response body, its properties read on the page, with
   * `items`, `hasNextPage()`, `getNextPage()` and `iterPages()`. Or iterate it with `for await`
   * over every item of every page, fetched on demand.
   */
  public list(
    options?: InvoicingEntitiesListOptions,
    requestOptions?: RequestOptions
  ): PagePromise<InvoicingEntityList, InvoicingEntity> {
    return new PagePromise<InvoicingEntityList, InvoicingEntity>(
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
    options?: InvoicingEntitiesListOptions,
    requestOptions?: RequestOptions
  ): APIPromise<InvoicingEntityList> {
    const request = new MeteroidRequest("GET", "/api/v2/invoicing-entities");

    request.setQueryParam("limit", options?.limit);
    request.setQueryParam("after", options?.after);
    request.setQueryParam("order", options?.order);
    return request.send(
      this.requestCtx,
      InvoicingEntityListSerializer.parse,
      requestOptions
    );
  }

  /** Get an invoicing entity */
  public retrieve(
    id: string,
    requestOptions?: RequestOptions
  ): APIPromise<InvoicingEntity> {
    const request = new MeteroidRequest("GET", "/api/v2/invoicing-entities/{id}");

    request.setPathParam("id", id);
    return request.send(this.requestCtx, InvoicingEntitySerializer.parse, requestOptions);
  }
}
