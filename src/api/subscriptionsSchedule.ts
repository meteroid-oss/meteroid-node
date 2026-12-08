// this file is @generated

import { type Schedule, ScheduleSerializer } from "../models/schedule.js";
import { type Subscription, SubscriptionSerializer } from "../models/subscription.js";
import type { APIPromise } from "../apiPromise.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/**
 * The subscriptions schedule operations, reached through the client's `subscriptions.schedule`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class SubscriptionsSchedule {
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /**
   * Get a subscription's schedule
   *
   * The changes waiting for their date, soonest first: plan changes, cancellations and amendments
   * scheduled for the period's end or a date. `DELETE …/schedule/{id}` revokes one.
   */
  public retrieve(
    idOrExternalId: string,
    requestOptions?: RequestOptions
  ): APIPromise<Schedule> {
    const request = new MeteroidRequest(
      "GET",
      "/api/v2/subscriptions/{id_or_external_id}/schedule"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    return request.send(this.requestCtx, ScheduleSerializer.parse, requestOptions);
  }

  /**
   * Revoke a scheduled change
   *
   * Withdraws a change waiting for its date, by its id in `GET …/schedule` (or the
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
      "/api/v2/subscriptions/{id_or_external_id}/schedule/{id}"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setPathParam("id", id);
    return request.send(this.requestCtx, SubscriptionSerializer.parse, requestOptions);
  }
}
