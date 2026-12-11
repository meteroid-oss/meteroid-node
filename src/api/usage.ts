// this file is @generated

import { type EstimateUsage, EstimateUsageSerializer } from "../models/estimateUsage.js";
import {
  type UnattributedUsage,
  UnattributedUsageSerializer,
} from "../models/unattributedUsage.js";
import { type UsageEstimate, UsageEstimateSerializer } from "../models/usageEstimate.js";
import { type UsageReport, UsageReportSerializer } from "../models/usageReport.js";
import { UsageCostsApi } from "./usageCostsApi.js";
import { UsageEvents } from "./usageEvents.js";
import type { APIPromise } from "../apiPromise.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `retrieveForCustomer`. */
export interface UsageRetrieveForCustomerOptions {
  /** The start, inclusive: a date (midnight UTC) or an RFC 3339 date-time. */
  from: string;
  /** The end, exclusive: a date or an RFC 3339 date-time, at most 366 days after `from`. */
  to: string;
  /** Only this metric, by code (or id). */
  metric?: string | undefined;
}

/** The query and header parameters of `retrieveUnattributed`. */
export interface UsageRetrieveUnattributedOptions {
  /** The start, inclusive; the first day of the current month (UTC) when left out. */
  from?: string | undefined;
  /**
   * The end, exclusive, at most 366 days after `from`; the first day of the next month when
   * left out.
   */
  to?: string | undefined;
}

/** The query and header parameters of `retrieveForSubscription`. */
export interface UsageRetrieveForSubscriptionOptions {
  /**
   * The start, inclusive: a date or an RFC 3339 date-time; the current period's start when
   * left out.
   */
  from?: string | undefined;
  /**
   * The end, exclusive, at most 366 days after `from`; the current period's end when left
   * out.
   */
  to?: string | undefined;
  /** Only this metric, by code (or id). */
  metric?: string | undefined;
}

/** The query and header parameters of `retrieveSummary`. */
export interface UsageRetrieveSummaryOptions {
  /** The start, inclusive: a date (midnight UTC) or an RFC 3339 date-time. */
  from: string;
  /** The end, exclusive: a date or an RFC 3339 date-time, at most 366 days after `from`. */
  to: string;
  /** Only this metric, by code (or id). */
  metric?: string | undefined;
}

/**
 * The usage operations, reached through the client's `usage`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class Usage {
  private _costs?: UsageCostsApi;
  private _events?: UsageEvents;
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /** The costs operations. */
  public get costs(): UsageCostsApi {
    this._costs ??= new UsageCostsApi(this.requestCtx);
    return this._costs;
  }

  /** The events operations. */
  public get events(): UsageEvents {
    this._events ??= new UsageEvents(this.requestCtx);
    return this._events;
  }

  /**
   * Get a customer's usage
   *
   * Its usage of each live metric (or of `metric`) over `[from, to)`, across its subscriptions,
   * split by the metric's dimensions; 366 days at most. Counts towards the usage reads' rate limit.
   */
  public retrieveForCustomer(
    idOrExternalId: string,
    options: UsageRetrieveForCustomerOptions,
    requestOptions?: RequestOptions
  ): APIPromise<UsageReport> {
    const request = new MeteroidRequest(
      "GET",
      "/api/v2/customers/{id_or_external_id}/usage"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setQueryParam("from", options.from);
    request.setQueryParam("to", options.to);
    request.setQueryParam("metric", options?.metric);
    return request.send(this.requestCtx, UsageReportSerializer.parse, requestOptions);
  }

  /**
   * Get a customer's unattributed usage
   *
   * Its usage no subscription bills: while only subscriptions for resources price a metric (none
   * for the customer itself), the events attributed to none of their resources.
   */
  public retrieveUnattributed(
    idOrExternalId: string,
    options?: UsageRetrieveUnattributedOptions,
    requestOptions?: RequestOptions
  ): APIPromise<UnattributedUsage> {
    const request = new MeteroidRequest(
      "GET",
      "/api/v2/customers/{id_or_external_id}/usage/unattributed"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setQueryParam("from", options?.from);
    request.setQueryParam("to", options?.to);
    return request.send(
      this.requestCtx,
      UnattributedUsageSerializer.parse,
      requestOptions
    );
  }

  /**
   * Get a subscription's usage
   *
   * Usage of each metric it bills over `[from, to)`, the current period by default. For the
   * current period it also carries, in beta, the costs so far and where the period is heading
   * (`projected_quantity`, `projected_costs`, `projected_totals`). That reading, quantities
   * included, is shared for up to 30 seconds (`computed_at`); sending events drops it, but
   * metering takes a few seconds to count them. To poll for events just sent, pass `from` and
   * `to`: a range is read afresh each time. Counts towards the usage reads' rate limit.
   */
  public retrieveForSubscription(
    idOrExternalId: string,
    options?: UsageRetrieveForSubscriptionOptions,
    requestOptions?: RequestOptions
  ): APIPromise<UsageReport> {
    const request = new MeteroidRequest(
      "GET",
      "/api/v2/subscriptions/{id_or_external_id}/usage"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setQueryParam("from", options?.from);
    request.setQueryParam("to", options?.to);
    request.setQueryParam("metric", options?.metric);
    return request.send(this.requestCtx, UsageReportSerializer.parse, requestOptions);
  }

  /**
   * Estimate an event's fee
   *
   * Plan feature.
   *
   * What the event would add to the subscription's next invoice if ingested now, given this
   * period's usage; nothing is written. With tiers, volumes or packages, it is what the period's
   * price gains with the event. Before discounts, credits and tax. Counts towards the usage reads'
   * rate limit.
   */
  public estimate(
    idOrExternalId: string,
    estimateUsage: EstimateUsage,
    requestOptions?: RequestOptions
  ): APIPromise<UsageEstimate> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/subscriptions/{id_or_external_id}/usage/estimate"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setBody(EstimateUsageSerializer.serialize(estimateUsage));
    return request.send(this.requestCtx, UsageEstimateSerializer.parse, requestOptions);
  }

  /**
   * Get the usage summary
   *
   * The tenant's usage of each live metric (or of `metric`) over `[from, to)`, all customers
   * together; 366 days at most. Counts towards the usage reads' rate limit.
   */
  public retrieveSummary(
    options: UsageRetrieveSummaryOptions,
    requestOptions?: RequestOptions
  ): APIPromise<UsageReport> {
    const request = new MeteroidRequest("GET", "/api/v2/usage/summary");

    request.setQueryParam("from", options.from);
    request.setQueryParam("to", options.to);
    request.setQueryParam("metric", options?.metric);
    return request.send(this.requestCtx, UsageReportSerializer.parse, requestOptions);
  }
}
