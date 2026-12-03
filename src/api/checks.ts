// this file is @generated

import {
  type EntitlementCheck,
  EntitlementCheckSerializer,
} from "../models/entitlementCheck.js";
import type { APIPromise } from "../apiPromise.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `checkEntitlement`. */
export interface ChecksCheckEntitlementOptions {
  /**
   * Units about to be consumed. Defaults to 1. `0` asks whether the customer is still within
   * the limit: refused once usage is already past a limit that refuses, as a credit balance
   * below 0 is.
   */
  requested?: string | undefined;
  /** Limits counted by your app: replaces the stored count for this request. Server key only. */
  currentCount?: string | undefined;
  /** Adds how each level's value was built. Server key only. */
  explain?: boolean | undefined;
  /**
   * Deprecated: also applies that subscription's credit at zero, as before.
   * The subscription deciding the feature still answers for its value.
   */
  subscriptionId?: string | undefined;
  /** At most one resource, as `resources[<key>]=<value>` */
  resources?: { [key: string]: string } | undefined;
  /** Asserted attributes, as `attributes[<type>.<attribute>]=<value>` */
  attributes?: { [key: string]: string } | undefined;
  /** No longer supported: limits are not grouped, and a check sending `group[<property>]` is refused with 400 */
  group?: { [key: string]: string } | undefined;
}

/** The checks operations, reached through the client's `checks`. */
export class Checks {
  /** @internal */
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /**
   * Check customer entitlement
   *
   * Beta: this operation may change in a minor release.
   *
   * Plan feature.
   *
   * Whether the customer may consume `requested` more of a feature right now, at every level of
   * the path: the customer, and the resource named by `resources[<key>]=<value>`, with asserted
   * attributes as `attributes[<type>.<attribute>]=<value>`. Each level answers from its own value
   * and usage, and all must allow. A limit that allows overage never refuses: `in_overage` tells
   * when the request goes beyond it. Usage that cannot be read refuses a limit that denies with
   * `USAGE_UNAVAILABLE` (`reason_type: unavailable`), and warns `usage_unavailable`. `explain` and
   * `current_count` take a server key.
   *
   * Beta: the request and response shapes of this endpoint may change before general availability.
   */
  public checkEntitlement(
    idOrAlias: string,
    featureIdOrCode: string,
    options?: ChecksCheckEntitlementOptions,
    requestOptions?: RequestOptions
  ): APIPromise<EntitlementCheck> {
    const request = new MeteroidRequest(
      "GET",
      "/api/v1/customers/{id_or_alias}/entitlements/{feature_id_or_code}/check"
    );

    request.setPathParam("id_or_alias", idOrAlias);
    request.setPathParam("feature_id_or_code", featureIdOrCode);
    request.setQueryParam("requested", options?.requested);
    request.setQueryParam("current_count", options?.currentCount);
    request.setQueryParam("explain", options?.explain);
    request.setQueryParam("subscription_id", options?.subscriptionId);
    request.setStructuredQueryParam("resources", options?.resources, true, true);
    request.setStructuredQueryParam("attributes", options?.attributes, true, true);
    request.setStructuredQueryParam("group", options?.group, true, true);
    return request.send(
      this.requestCtx,
      EntitlementCheckSerializer.parse,
      requestOptions
    );
  }
}
