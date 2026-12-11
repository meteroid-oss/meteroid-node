// this file is @generated

import { type AmendEvent, AmendEventSerializer } from "../models/amendEvent.js";
import { type EventChange, EventChangeSerializer } from "../models/eventChange.js";
import { type IngestEvents, IngestEventsSerializer } from "../models/ingestEvents.js";
import {
  type IngestEventsResult,
  IngestEventsResultSerializer,
} from "../models/ingestEventsResult.js";
import type { IngestSegmentEventsCustomer } from "../models/ingestSegmentEventsCustomer.js";
import {
  type SegmentTrackEvent,
  SegmentTrackEventSerializer,
} from "../models/segmentTrackEvent.js";
import { type VoidEvent, VoidEventSerializer } from "../models/voidEvent.js";
import type { APIPromise } from "../apiPromise.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `ingest`. */
export interface EventsIngestOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey?: string | undefined;
}

/** The query and header parameters of `ingestSegment`. */
export interface EventsIngestSegmentOptions {
  /** Which identity is the customer's alias: `group` (the default) or `user`. */
  customer?: IngestSegmentEventsCustomer | undefined;
  /** Accept timestamps up to 13 months ago instead of 24 hours. */
  allowBackfilling?: boolean | undefined;
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey?: string | undefined;
}

/** The query and header parameters of `amend`. */
export interface EventsAmendOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey?: string | undefined;
}

/** The query and header parameters of `void`. */
export interface EventsVoidOptions {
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
 * The events operations, reached through the client's `events`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class Events {
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /**
   * Ingest events
   *
   * 1 to 500 events a request, the body 1 MB at most. Properties are stored as text (`1048576`,
   * `true`).
   *
   * Events are deduplicated by `event_id` and `customer` for 35 days: the first copy is kept,
   * later ones are ignored even if they differ. An event dated in an invoiced period is stored
   * but never billed.
   *
   * One rejected event refuses the whole batch (`422 validation_failed`, each at its pointer in
   * `errors`, like `/events/3/customer`); resending the fixed batch is safe. With
   * `allow_partial_failures`, the others are ingested and `rejected` lists the refused ones.
   */
  public ingest(
    ingestEvents: IngestEvents,
    options?: EventsIngestOptions,
    requestOptions?: RequestOptions
  ): APIPromise<IngestEventsResult> {
    const request = new MeteroidRequest("POST", "/api/v2/events/ingest");

    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    request.setBody(IngestEventsSerializer.serialize(ingestEvents));
    return request.send(
      this.requestCtx,
      IngestEventsResultSerializer.parse,
      requestOptions
    );
  }

  /**
   * Ingest Segment events
   *
   * Plan feature.
   *
   * For Segment's Webhooks (Actions) destination: one `track` event or up to 4,000, the body
   * 1 MB at most. `messageId` is the `event_id`, `event` the code, and the customer the alias in
   * `context.groupId` (or `groupId`), or in `userId` with `customer=user`. Timestamps follow
   * `/events/ingest`.
   *
   * `rejected` lists refused events at their pointer (`/3/userId`). A `429` ingests nothing;
   * after a `503`, `detail` names the first event not ingested. Resending is safe: events are
   * deduplicated by `messageId` and customer for 35 days. Pick `customer` once per source, or
   * the same events are billed again to other customers.
   */
  public ingestSegment(
    segmentTrackEvent: SegmentTrackEvent[],
    options?: EventsIngestSegmentOptions,
    requestOptions?: RequestOptions
  ): APIPromise<IngestEventsResult> {
    const request = new MeteroidRequest("POST", "/api/v2/events/segment");

    request.setQueryParam("customer", options?.customer);
    request.setQueryParam("allow_backfilling", options?.allowBackfilling);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    request.setBody(
      segmentTrackEvent.map((item) => SegmentTrackEventSerializer.serialize(item))
    );
    return request.send(
      this.requestCtx,
      IngestEventsResultSerializer.parse,
      requestOptions
    );
  }

  /**
   * Amend an event
   *
   * Plan feature.
   *
   * Replaces an ingested event's timestamp and properties, asynchronously. To change its code or
   * customer, void it and send a new one. Only for events ingested in the last 35 days, neither
   * timestamp in an invoiced period; tenants keeping the last copy of events resend instead. A
   * just-ingested event can answer `404`: wait for one change to show before the next (the
   * latest `ingested_at` wins).
   */
  public amend(
    id: string,
    amendEvent: AmendEvent,
    options?: EventsAmendOptions,
    requestOptions?: RequestOptions
  ): APIPromise<EventChange> {
    const request = new MeteroidRequest("POST", "/api/v2/events/{id}/amend");

    request.setPathParam("id", id);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    request.setBody(AmendEventSerializer.serialize(amendEvent));
    return request.send(this.requestCtx, EventChangeSerializer.parse, requestOptions);
  }

  /**
   * Void an event
   *
   * Plan feature.
   *
   * Voids an ingested event, asynchronously. Only for events ingested in the last 35 days,
   * outside an invoiced period; tenants keeping the last copy of events resend instead. A
   * just-ingested event, or a retried void already applied, can answer `404`: wait for one
   * change to show before the next.
   */
  public void(
    id: string,
    voidEvent: VoidEvent,
    options?: EventsVoidOptions,
    requestOptions?: RequestOptions
  ): APIPromise<EventChange> {
    const request = new MeteroidRequest("POST", "/api/v2/events/{id}/void");

    request.setPathParam("id", id);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    request.setBody(VoidEventSerializer.serialize(voidEvent));
    return request.send(this.requestCtx, EventChangeSerializer.parse, requestOptions);
  }
}
