// this file is @generated

import {
  type ScheduledChangeList,
  ScheduledChangeListSerializer,
} from "../models/scheduledChangeList.js";
import { type Subscription, SubscriptionSerializer } from "../models/subscription.js";
import type { APIPromise } from "../apiPromise.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/**
 * The subscriptions scheduled changes operations, reached through the client's `subscriptions.scheduledChanges`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class SubscriptionsScheduledChanges {
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /**
   * List a subscription's scheduled changes
   *
   * The changes waiting for their date, soonest first: plan changes, cancellations, amendments and
   * phases (Enterprise) scheduled for the period's end or a date. `DELETE
   * …/scheduled-changes/{id}` revokes one.
   */
  public list(
    idOrExternalId: string,
    requestOptions?: RequestOptions
  ): APIPromise<ScheduledChangeList> {
    const request = new MeteroidRequest(
      "GET",
      "/api/v2/subscriptions/{id_or_external_id}/scheduled-changes"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    return request.send(
      this.requestCtx,
      ScheduledChangeListSerializer.parse,
      requestOptions
    );
  }

  /**
   * Revoke a scheduled change
   *
   * Withdraws a change waiting for its date, by its id in `GET …/scheduled-changes` (or the
   * `scheduled_change` its change answered): a plan change, an amendment or a cancellation (for a
   * cancellation, the same as `POST …/cancel/revoke`). The subscription stays as it is.
   */
  public revoke(
    idOrExternalId: string,
    id: string,
    requestOptions?: RequestOptions
  ): APIPromise<Subscription> {
    const request = new MeteroidRequest(
      "DELETE",
      "/api/v2/subscriptions/{id_or_external_id}/scheduled-changes/{id}"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setPathParam("id", id);
    return request.send(this.requestCtx, SubscriptionSerializer.parse, requestOptions);
  }
}
