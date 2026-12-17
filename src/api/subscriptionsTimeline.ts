// this file is @generated

import { type Timeline, TimelineSerializer } from "../models/timeline.js";
import { type TimelineEdit, TimelineEditSerializer } from "../models/timelineEdit.js";
import {
  type TimelinePreview,
  TimelinePreviewSerializer,
} from "../models/timelinePreview.js";
import type { APIPromise } from "../apiPromise.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `retrieve`. */
export interface SubscriptionsTimelineRetrieveOptions {
  /** How far the projection reads, 1 to 60 months; 12 by default. */
  months?: number | undefined;
}

/** The query and header parameters of `edit`. */
export interface SubscriptionsTimelineEditOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey?: string | undefined;
}

/**
 * The subscriptions timeline operations, reached through the client's `subscriptions.timeline`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class SubscriptionsTimeline {
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /**
   * Get a subscription's timeline
   *
   * Plan feature.
   *
   * Its phases, dated add-ons and discounts, its contract term, and the invoices its facts bill
   * over the next months. A subscription created with phases (its own, its quote's or its plan's
   * template) lists each of them in order, the one at offset 0 included: from the billing start
   * (the trial's end when there is one), with its label and every charge price and seat floor it
   * stated.
   */
  public retrieve(
    idOrExternalId: string,
    options?: SubscriptionsTimelineRetrieveOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Timeline> {
    const request = new MeteroidRequest(
      "GET",
      "/api/v2/subscriptions/{id_or_external_id}/timeline"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setQueryParam("months", options?.months);
    return request.send(this.requestCtx, TimelineSerializer.parse, requestOptions);
  }

  /**
   * Edit a subscription's timeline
   *
   * Plan feature.
   *
   * Applies the edits in order in one transaction: all of them or none. Phases start on renewals
   * (any day when prorated); a phase already started is never rewritten. An `Idempotency-Key` is
   * required: an edit adding an add-on would add it twice on a retry. Once applied, an edit whose
   * timeline cannot be read back answers `202`.
   */
  public edit(
    idOrExternalId: string,
    timelineEdit: TimelineEdit,
    options?: SubscriptionsTimelineEditOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Timeline> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/subscriptions/{id_or_external_id}/timeline"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    request.setBody(TimelineEditSerializer.serialize(timelineEdit));
    return request.send(this.requestCtx, TimelineSerializer.parse, requestOptions);
  }

  /**
   * Preview a timeline edit
   *
   * Plan feature.
   *
   * What the subscription would bill with the edit applied; nothing is written. Refused as the
   * edit would be.
   */
  public preview(
    idOrExternalId: string,
    timelineEdit: TimelineEdit,
    requestOptions?: RequestOptions
  ): APIPromise<TimelinePreview> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/subscriptions/{id_or_external_id}/timeline/preview"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setBody(TimelineEditSerializer.serialize(timelineEdit));
    return request.send(this.requestCtx, TimelinePreviewSerializer.parse, requestOptions);
  }
}
