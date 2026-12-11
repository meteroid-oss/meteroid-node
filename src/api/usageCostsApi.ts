// this file is @generated

import type { Granularity } from "../models/granularity.js";
import { type UsageCosts, UsageCostsSerializer } from "../models/usageCosts.js";
import type { APIPromise } from "../apiPromise.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `listForCustomer`. */
export interface UsageCostsApiListForCustomerOptions {
  /** The metric, by code (or id). */
  metric: string;
  /** How long each bucket is. */
  granularity: Granularity;
  /** The start, inclusive: a date or an RFC 3339 date-time. */
  from: string;
  /** The end, exclusive; at most 93 days after `from`. */
  to: string;
  /** An event property to split the usage by. */
  groupBy?: string | undefined;
}

/** The query and header parameters of `listForSubscription`. */
export interface UsageCostsApiListForSubscriptionOptions {
  /** The metric, by code (or id). */
  metric: string;
  /** How long each bucket is. */
  granularity: Granularity;
  /** The start, inclusive: a date or an RFC 3339 date-time. */
  from: string;
  /** The end, exclusive; at most 93 days after `from`. */
  to: string;
  /** An event property to split the usage by. */
  groupBy?: string | undefined;
}

/**
 * The usage costs operations, reached through the client's `usage.costs`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class UsageCostsApi {
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /**
   * Get a customer's usage costs
   *
   * Plan feature.
   *
   * One metric's usage and cost per hour, day or month, split by an event property when asked,
   * summed across the subscriptions billing it. Per-unit prices and rates by dimension cost
   * exactly; a price depending on the whole period's usage gives what each bucket adds to it
   * (`exact: false`). At most 93 days.
   */
  public listForCustomer(
    idOrExternalId: string,
    options: UsageCostsApiListForCustomerOptions,
    requestOptions?: RequestOptions
  ): APIPromise<UsageCosts> {
    const request = new MeteroidRequest(
      "GET",
      "/api/v2/customers/{id_or_external_id}/usage/costs"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setQueryParam("metric", options.metric);
    request.setQueryParam("granularity", options.granularity);
    request.setQueryParam("from", options.from);
    request.setQueryParam("to", options.to);
    request.setQueryParam("group_by", options?.groupBy);
    return request.send(this.requestCtx, UsageCostsSerializer.parse, requestOptions);
  }

  /**
   * Get a subscription's usage costs
   *
   * Plan feature.
   *
   * As a customer's, counting only the events the subscription bills (for a subscription for a
   * resource, those attributed to it) and only its own billing periods. At most 93 days.
   */
  public listForSubscription(
    idOrExternalId: string,
    options: UsageCostsApiListForSubscriptionOptions,
    requestOptions?: RequestOptions
  ): APIPromise<UsageCosts> {
    const request = new MeteroidRequest(
      "GET",
      "/api/v2/subscriptions/{id_or_external_id}/usage/costs"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setQueryParam("metric", options.metric);
    request.setQueryParam("granularity", options.granularity);
    request.setQueryParam("from", options.from);
    request.setQueryParam("to", options.to);
    request.setQueryParam("group_by", options?.groupBy);
    return request.send(this.requestCtx, UsageCostsSerializer.parse, requestOptions);
  }
}
