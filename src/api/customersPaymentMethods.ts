// this file is @generated

import type { Order } from "../models/order.js";
import { type PaymentMethod, PaymentMethodSerializer } from "../models/paymentMethod.js";
import {
  type PaymentMethodList,
  PaymentMethodListSerializer,
} from "../models/paymentMethodList.js";
import type { APIPromise } from "../apiPromise.js";
import { PagePromise } from "../pagination.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `list`. */
export interface CustomersPaymentMethodsListOptions {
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
 * The customers payment methods operations, reached through the client's `customers.paymentMethods`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class CustomersPaymentMethods {
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /**
   * List a customer's payment methods
   *
   * The instruments the customer saved and has not removed, newest first unless `order=asc`,
   * paged by cursor. A customer adds one through checkout or the portal.
   *
   * Await it for the first page: the response body, its properties read on the page, with
   * `items`, `hasNextPage()`, `getNextPage()` and `iterPages()`. Or iterate it with `for await`
   * over every item of every page, fetched on demand.
   */
  public list(
    idOrExternalId: string,
    options?: CustomersPaymentMethodsListOptions,
    requestOptions?: RequestOptions
  ): PagePromise<PaymentMethodList, PaymentMethod> {
    return new PagePromise<PaymentMethodList, PaymentMethod>(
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
    options?: CustomersPaymentMethodsListOptions,
    requestOptions?: RequestOptions
  ): APIPromise<PaymentMethodList> {
    const request = new MeteroidRequest(
      "GET",
      "/api/v2/customers/{id_or_external_id}/payment-methods"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setQueryParam("limit", options?.limit);
    request.setQueryParam("after", options?.after);
    request.setQueryParam("order", options?.order);
    return request.send(
      this.requestCtx,
      PaymentMethodListSerializer.parse,
      requestOptions
    );
  }

  /** Get a customer's payment method */
  public retrieve(
    idOrExternalId: string,
    id: string,
    requestOptions?: RequestOptions
  ): APIPromise<PaymentMethod> {
    const request = new MeteroidRequest(
      "GET",
      "/api/v2/customers/{id_or_external_id}/payment-methods/{id}"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setPathParam("id", id);
    return request.send(this.requestCtx, PaymentMethodSerializer.parse, requestOptions);
  }

  /**
   * Remove a customer's payment method
   *
   * Detaches it at the payment provider, which can no longer charge it. When it was the default,
   * the customer's newest usable method becomes the default. A subscription it paid falls back to
   * the customer's other methods, or to dunning when none is left. Removing it again is a no-op.
   */
  public delete(
    idOrExternalId: string,
    id: string,
    requestOptions?: RequestOptions
  ): APIPromise<void> {
    const request = new MeteroidRequest(
      "DELETE",
      "/api/v2/customers/{id_or_external_id}/payment-methods/{id}"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setPathParam("id", id);
    return request.sendNoResponseBody(this.requestCtx, requestOptions);
  }
}
