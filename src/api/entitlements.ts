// this file is @generated

import { type AppCount, AppCountSerializer } from "../models/appCount.js";
import {
  type CheckEntitlement,
  CheckEntitlementSerializer,
} from "../models/checkEntitlement.js";
import {
  type CustomerEntitlementRead,
  CustomerEntitlementReadSerializer,
} from "../models/customerEntitlementRead.js";
import { type Entitlement, EntitlementSerializer } from "../models/entitlement.js";
import {
  type EntitlementCheck,
  EntitlementCheckSerializer,
} from "../models/entitlementCheck.js";
import {
  type EntitlementHistory,
  EntitlementHistorySerializer,
} from "../models/entitlementHistory.js";
import {
  type EntitlementSnapshot,
  EntitlementSnapshotSerializer,
} from "../models/entitlementSnapshot.js";
import { type ReportUsage, ReportUsageSerializer } from "../models/reportUsage.js";
import {
  type SubscriptionEntitlementList,
  SubscriptionEntitlementListSerializer,
} from "../models/subscriptionEntitlementList.js";
import { EntitlementsOverrides } from "./entitlementsOverrides.js";
import type { APIPromise } from "../apiPromise.js";
import { PagePromise } from "../pagination.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `listForCustomer`. */
export interface EntitlementsListForCustomerOptions {
  /** A stored resource of the customer, by id */
  resource?: string | undefined;
  /** With `resource[key]`: a resource, stored or not, by its type's code */
  resourceType?: string | undefined;
  /** With `resource[type]`: the resource's key value */
  resourceKey?: string | undefined;
  /** Asserted attributes, as `attributes[<type>.<attribute>]=<value>`; a stored resource's own win */
  attributes?: { [key: string]: string } | undefined;
  /** The `ETag` of a previous answer */
  ifNoneMatch?: string | undefined;
}

/** The query and header parameters of `retrieveForCustomer`. */
export interface EntitlementsRetrieveForCustomerOptions {
  /** A stored resource of the customer, by id */
  resource?: string | undefined;
  /** With `resource[key]`: a resource, stored or not, by its type's code */
  resourceType?: string | undefined;
  /** With `resource[type]`: the resource's key value */
  resourceKey?: string | undefined;
  /** Asserted attributes, as `attributes[<type>.<attribute>]=<value>` */
  attributes?: { [key: string]: string } | undefined;
}

/** The query and header parameters of `checkByQuery`. */
export interface EntitlementsCheckByQueryOptions {
  /**
   * The units about to be used, a decimal string; 1 by default. `0` asks whether the customer
   * is still within the limit: refused once usage is already past a limit that refuses, as a
   * credit balance below 0 is.
   */
  requested?: string | undefined;
  /** A limit counted by your app: the count to check, instead of the last one reported. */
  currentCount?: string | undefined;
  /** Adds how each level's value was made (`explain` on each level). */
  explain?: boolean | undefined;
  /** A stored resource of the customer, by id */
  resource?: string | undefined;
  /** With `resource[key]`: a resource, stored or not, by its type's code */
  resourceType?: string | undefined;
  /** With `resource[type]`: the resource's key value */
  resourceKey?: string | undefined;
  /** Asserted attributes, as `attributes[<type>.<attribute>]=<value>` */
  attributes?: { [key: string]: string } | undefined;
}

/** The query and header parameters of `reportUsage`. */
export interface EntitlementsReportUsageOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey: string;
}

/** The query and header parameters of `listHistory`. */
export interface EntitlementsListHistoryOptions {
  /** How many items, 1 to 100; 20 by default. */
  limit?: number | undefined;
  /** The `next_cursor` of the previous page; omit it for the first page. Send it back as is, with the same filters and `order`: pages never repeat or skip an item as the list changes. A cursor from another list is refused (`422 validation_failed`, `invalid` at `after`). */
  after?: string | undefined;
}

/**
 * The entitlements operations, reached through the client's `entitlements`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class Entitlements {
  private _overrides?: EntitlementsOverrides;
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /** The overrides operations. */
  public get overrides(): EntitlementsOverrides {
    this._overrides ??= new EntitlementsOverrides(this.requestCtx);
    return this._overrides;
  }

  /**
   * List what a customer may use
   *
   * Every feature, for the customer and for the resource named by `resource` (a stored
   * resource's id) or `resource[type]` and `resource[key]`. The `ETag` changes with values, not
   * usage: send it as `If-None-Match` for a `304`. Usage that cannot be read leaves out `used`,
   * with the warning `usage_unavailable`.
   */
  public listForCustomer(
    idOrExternalId: string,
    options?: EntitlementsListForCustomerOptions,
    requestOptions?: RequestOptions
  ): APIPromise<EntitlementSnapshot> {
    const request = new MeteroidRequest(
      "GET",
      "/api/v2/customers/{id_or_external_id}/entitlements"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setQueryParam("resource", options?.resource);
    request.setQueryParam("resource[type]", options?.resourceType);
    request.setQueryParam("resource[key]", options?.resourceKey);
    request.setStructuredQueryParam("attributes", options?.attributes, true, true);
    request.setHeaderParam("If-None-Match", options?.ifNoneMatch);
    return request.send(
      this.requestCtx,
      EntitlementSnapshotSerializer.parse,
      requestOptions
    );
  }

  /**
   * Check an entitlement
   *
   * Whether the customer may use `requested` more of a feature now. The customer and the
   * `resource`, if named, must both allow. A limit that bills overage never refuses: `in_overage`
   * says the request goes past it. If a refusing limit's usage cannot be read, the check refuses
   * with `usage_unavailable` (`reason_type: unavailable`) and a `retry_at` 30 seconds ahead.
   */
  public check(
    idOrExternalId: string,
    checkEntitlement: CheckEntitlement,
    requestOptions?: RequestOptions
  ): APIPromise<EntitlementCheck> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/customers/{id_or_external_id}/entitlements/check"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setBody(CheckEntitlementSerializer.serialize(checkEntitlement));
    return request.send(
      this.requestCtx,
      EntitlementCheckSerializer.parse,
      requestOptions
    );
  }

  /**
   * Get what a customer may use of a feature
   *
   * One feature of the snapshot (code or id), with the same query and the same warnings; it
   * carries no `ETag`.
   */
  public retrieveForCustomer(
    idOrExternalId: string,
    feature: string,
    options?: EntitlementsRetrieveForCustomerOptions,
    requestOptions?: RequestOptions
  ): APIPromise<CustomerEntitlementRead> {
    const request = new MeteroidRequest(
      "GET",
      "/api/v2/customers/{id_or_external_id}/entitlements/{feature}"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setPathParam("feature", feature);
    request.setQueryParam("resource", options?.resource);
    request.setQueryParam("resource[type]", options?.resourceType);
    request.setQueryParam("resource[key]", options?.resourceKey);
    request.setStructuredQueryParam("attributes", options?.attributes, true, true);
    return request.send(
      this.requestCtx,
      CustomerEntitlementReadSerializer.parse,
      requestOptions
    );
  }

  /**
   * Check an entitlement (GET)
   *
   * The `GET` form of `POST …/entitlements/check`, its inputs as query parameters: `resource`
   * (an id) or `resource[type]` and `resource[key]`, and `attributes[<type>.<attribute>]=<value>`.
   */
  public checkByQuery(
    idOrExternalId: string,
    feature: string,
    options?: EntitlementsCheckByQueryOptions,
    requestOptions?: RequestOptions
  ): APIPromise<EntitlementCheck> {
    const request = new MeteroidRequest(
      "GET",
      "/api/v2/customers/{id_or_external_id}/entitlements/{feature}/check"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setPathParam("feature", feature);
    request.setQueryParam("requested", options?.requested);
    request.setQueryParam("current_count", options?.currentCount);
    request.setQueryParam("explain", options?.explain);
    request.setQueryParam("resource", options?.resource);
    request.setQueryParam("resource[type]", options?.resourceType);
    request.setQueryParam("resource[key]", options?.resourceKey);
    request.setStructuredQueryParam("attributes", options?.attributes, true, true);
    return request.send(
      this.requestCtx,
      EntitlementCheckSerializer.parse,
      requestOptions
    );
  }

  /**
   * Report usage counted by your app
   *
   * For a limit your app counts: `set` the count, or `add` to it, for the customer or one
   * resource. An `Idempotency-Key` is required and kept with the count for the tenant's retention
   * (7 days by default): a retry answers its first count, applying nothing. A report older than
   * the last `set` is recorded and changes nothing.
   */
  public reportUsage(
    idOrExternalId: string,
    feature: string,
    reportUsage: ReportUsage,
    options: EntitlementsReportUsageOptions,
    requestOptions?: RequestOptions
  ): APIPromise<AppCount> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/customers/{id_or_external_id}/entitlements/{feature}/usage"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setPathParam("feature", feature);
    request.setHeaderParam("Idempotency-Key", options.idempotencyKey);
    request.setBody(ReportUsageSerializer.serialize(reportUsage));
    return request.send(this.requestCtx, AppCountSerializer.parse, requestOptions);
  }

  /**
   * Get an entitlement
   *
   * The open version of a row, whatever owns it: a feature's defaults, a plan version, an add-on,
   * a subscription or a customer. A revoked row is not found; its history still reads.
   */
  public retrieve(id: string, requestOptions?: RequestOptions): APIPromise<Entitlement> {
    const request = new MeteroidRequest("GET", "/api/v2/entitlements/{id}");

    request.setPathParam("id", id);
    return request.send(this.requestCtx, EntitlementSerializer.parse, requestOptions);
  }

  /**
   * List an entitlement's history
   *
   * Every version of the row, newest first: each edit revoked the version before it, and a
   * revoked row's last version carries `revoked_at` and `revoked_by`.
   *
   * Await it for the first page: the response body, its properties read on the page, with
   * `items`, `hasNextPage()`, `getNextPage()` and `iterPages()`. Or iterate it with `for await`
   * over every item of every page, fetched on demand.
   */
  public listHistory(
    id: string,
    options?: EntitlementsListHistoryOptions,
    requestOptions?: RequestOptions
  ): PagePromise<EntitlementHistory, Entitlement> {
    return new PagePromise<EntitlementHistory, Entitlement>(
      {
        style: "cursor",
        items: (page) => page.data,
        hasMore: (page) => page.hasMore,
        nextCursor: (page) => page.nextCursor,
        fetch: (cursor) =>
          this.#listHistory(
            id,
            cursor === undefined ? options : { ...options, after: cursor },
            requestOptions
          ),
      },
      options?.after
    );
  }

  #listHistory(
    id: string,
    options?: EntitlementsListHistoryOptions,
    requestOptions?: RequestOptions
  ): APIPromise<EntitlementHistory> {
    const request = new MeteroidRequest("GET", "/api/v2/entitlements/{id}/history");

    request.setPathParam("id", id);
    request.setQueryParam("limit", options?.limit);
    request.setQueryParam("after", options?.after);
    return request.send(
      this.requestCtx,
      EntitlementHistorySerializer.parse,
      requestOptions
    );
  }

  /**
   * List what a subscription grants
   *
   * Each feature the subscription includes, with the value deciding at its level (another
   * subscription's when it decides, this one's own then in `own_grant`), its policy and its usage,
   * then the features no subscription includes (defaults and overrides). Not paged: a tenant's
   * features are its catalog.
   */
  public listForSubscription(
    idOrExternalId: string,
    requestOptions?: RequestOptions
  ): APIPromise<SubscriptionEntitlementList> {
    const request = new MeteroidRequest(
      "GET",
      "/api/v2/subscriptions/{id_or_external_id}/entitlements"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    return request.send(
      this.requestCtx,
      SubscriptionEntitlementListSerializer.parse,
      requestOptions
    );
  }

  /**
   * Get what a subscription grants of a feature
   *
   * The feature (code or id) as the subscription's list reads it: one entry per level it is
   * included at, sorted by resource. A feature the list does not hold is not found.
   */
  public retrieveForSubscription(
    idOrExternalId: string,
    feature: string,
    requestOptions?: RequestOptions
  ): APIPromise<SubscriptionEntitlementList> {
    const request = new MeteroidRequest(
      "GET",
      "/api/v2/subscriptions/{id_or_external_id}/entitlements/{feature}"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setPathParam("feature", feature);
    return request.send(
      this.requestCtx,
      SubscriptionEntitlementListSerializer.parse,
      requestOptions
    );
  }
}
