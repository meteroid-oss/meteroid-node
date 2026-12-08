// this file is @generated

import { type CancelRollout, CancelRolloutSerializer } from "../models/cancelRollout.js";
import { type CreateRollout, CreateRolloutSerializer } from "../models/createRollout.js";
import type { Order } from "../models/order.js";
import {
  type PriceChangeList,
  PriceChangeListSerializer,
} from "../models/priceChangeList.js";
import { type Rollout, RolloutSerializer } from "../models/rollout.js";
import { type RolloutList, RolloutListSerializer } from "../models/rolloutList.js";
import type { RolloutSegment } from "../models/rolloutSegment.js";
import type { RolloutStatus } from "../models/rolloutStatus.js";
import type { RolloutSubscription } from "../models/rolloutSubscription.js";
import {
  type RolloutSubscriptionList,
  RolloutSubscriptionListSerializer,
} from "../models/rolloutSubscriptionList.js";
import type { RolloutSubscriptionStatus } from "../models/rolloutSubscriptionStatus.js";
import {
  type ScheduleRollout,
  ScheduleRolloutSerializer,
} from "../models/scheduleRollout.js";
import type { APIPromise } from "../apiPromise.js";
import { PagePromise } from "../pagination.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `list`. */
export interface RolloutsListOptions {
  /** Only those in one of these statuses: repeat the parameter for several. */
  status?: RolloutStatus[] | undefined;
  /** How many items, 1 to 100; 20 by default. */
  limit?: number | undefined;
  /** The `next_cursor` of the previous page; omit it for the first page. Send it back as is, with the same filters and `order`: pages never repeat or skip an item as the list changes. A cursor from another list is refused (`422 validation_failed`, `invalid` at `after`). */
  after?: string | undefined;
  /** `desc`, newest first (the default), or `asc`, oldest first. */
  order?: Order | undefined;
}

/** The query and header parameters of `create`. */
export interface RolloutsCreateOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey?: string | undefined;
}

/** The query and header parameters of `cancel`. */
export interface RolloutsCancelOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey?: string | undefined;
}

/** The query and header parameters of `schedule`. */
export interface RolloutsScheduleOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey?: string | undefined;
}

/** The query and header parameters of `listSubscriptions`. */
export interface RolloutsListSubscriptionsOptions {
  /** Only those in one of these statuses: repeat the parameter for several. */
  status?: RolloutSubscriptionStatus[] | undefined;
  segment?: RolloutSegment | undefined;
  /** How many items, 1 to 100; 20 by default. */
  limit?: number | undefined;
  /** The `next_cursor` of the previous page; omit it for the first page. Send it back as is, with the same filters and `order`: pages never repeat or skip an item as the list changes. A cursor from another list is refused (`422 validation_failed`, `invalid` at `after`). */
  after?: string | undefined;
}

/**
 * The rollouts operations, reached through the client's `rollouts`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class Rollouts {
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /**
   * List rollouts
   *
   * Plan feature.
   *
   * The tenant's rollouts, newest first unless `order=asc`, paged by cursor.
   *
   * Await it for the first page: the response body, its properties read on the page, with
   * `items`, `hasNextPage()`, `getNextPage()` and `iterPages()`. Or iterate it with `for await`
   * over every item of every page, fetched on demand.
   */
  public list(
    options?: RolloutsListOptions,
    requestOptions?: RequestOptions
  ): PagePromise<RolloutList, Rollout> {
    return new PagePromise<RolloutList, Rollout>(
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
    options?: RolloutsListOptions,
    requestOptions?: RequestOptions
  ): APIPromise<RolloutList> {
    const request = new MeteroidRequest("GET", "/api/v2/rollouts");

    request.setExplodedQueryParam("status", options?.status);
    request.setQueryParam("limit", options?.limit);
    request.setQueryParam("after", options?.after);
    request.setQueryParam("order", options?.order);
    return request.send(this.requestCtx, RolloutListSerializer.parse, requestOptions);
  }

  /**
   * Create a rollout
   *
   * Plan feature.
   *
   * A draft, its dry run: each live subscription of the cohort is prepared in the background, its
   * proposal read in `GET /rollouts/{id}/subscriptions`. Nothing is written on a subscription
   * until the rollout is scheduled.
   */
  public create(
    createRollout: CreateRollout,
    options?: RolloutsCreateOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Rollout> {
    const request = new MeteroidRequest("POST", "/api/v2/rollouts");

    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    request.setBody(CreateRolloutSerializer.serialize(createRollout));
    return request.send(this.requestCtx, RolloutSerializer.parse, requestOptions);
  }

  /**
   * Get a rollout
   *
   * Plan feature.
   */
  public retrieve(id: string, requestOptions?: RequestOptions): APIPromise<Rollout> {
    const request = new MeteroidRequest("GET", "/api/v2/rollouts/{id}");

    request.setPathParam("id", id);
    return request.send(this.requestCtx, RolloutSerializer.parse, requestOptions);
  }

  /**
   * Cancel a rollout
   *
   * Plan feature.
   *
   * A draft is dropped. A scheduled rollout withdraws every change not live yet, its subscriptions
   * staying on their current prices; a customer already told is told it will not happen. Changes
   * already live stay. A source plan the rollout archived is unarchived.
   */
  public cancel(
    id: string,
    cancelRollout: CancelRollout,
    options?: RolloutsCancelOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Rollout> {
    const request = new MeteroidRequest("POST", "/api/v2/rollouts/{id}/cancel");

    request.setPathParam("id", id);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    request.setBody(CancelRolloutSerializer.serialize(cancelRollout));
    return request.send(this.requestCtx, RolloutSerializer.parse, requestOptions);
  }

  /**
   * Schedule a rollout
   *
   * Plan feature.
   *
   * A draft whose subscriptions are all prepared is scheduled: each change is written on its
   * subscription and each customer told on their notice date. A plan move retiring its source
   * archives that plan. Sales-led subscriptions under owner review wait for their owner.
   */
  public schedule(
    id: string,
    scheduleRollout: ScheduleRollout,
    options?: RolloutsScheduleOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Rollout> {
    const request = new MeteroidRequest("POST", "/api/v2/rollouts/{id}/schedule");

    request.setPathParam("id", id);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    request.setBody(ScheduleRolloutSerializer.serialize(scheduleRollout));
    return request.send(this.requestCtx, RolloutSerializer.parse, requestOptions);
  }

  /**
   * List a rollout's subscriptions
   *
   * Plan feature.
   *
   * Every live subscription of its cohort, kept or left out with why, by subscription id, paged
   * by cursor: what each is proposed, or was written.
   *
   * Await it for the first page: the response body, its properties read on the page, with
   * `items`, `hasNextPage()`, `getNextPage()` and `iterPages()`. Or iterate it with `for await`
   * over every item of every page, fetched on demand.
   */
  public listSubscriptions(
    id: string,
    options?: RolloutsListSubscriptionsOptions,
    requestOptions?: RequestOptions
  ): PagePromise<RolloutSubscriptionList, RolloutSubscription> {
    return new PagePromise<RolloutSubscriptionList, RolloutSubscription>(
      {
        style: "cursor",
        items: (page) => page.data,
        hasMore: (page) => page.hasMore,
        nextCursor: (page) => page.nextCursor,
        fetch: (cursor) =>
          this.#listSubscriptions(
            id,
            cursor === undefined ? options : { ...options, after: cursor },
            requestOptions
          ),
      },
      options?.after
    );
  }

  #listSubscriptions(
    id: string,
    options?: RolloutsListSubscriptionsOptions,
    requestOptions?: RequestOptions
  ): APIPromise<RolloutSubscriptionList> {
    const request = new MeteroidRequest("GET", "/api/v2/rollouts/{id}/subscriptions");

    request.setPathParam("id", id);
    request.setExplodedQueryParam("status", options?.status);
    request.setQueryParam("segment", options?.segment);
    request.setQueryParam("limit", options?.limit);
    request.setQueryParam("after", options?.after);
    return request.send(
      this.requestCtx,
      RolloutSubscriptionListSerializer.parse,
      requestOptions
    );
  }

  /**
   * List a subscription's price changes
   *
   * Plan feature.
   *
   * The changes rollouts wrote on the subscription and still ahead of it, by date, as its customer
   * is told them.
   */
  public listSubscriptionPriceChanges(
    idOrExternalId: string,
    requestOptions?: RequestOptions
  ): APIPromise<PriceChangeList> {
    const request = new MeteroidRequest(
      "GET",
      "/api/v2/subscriptions/{id_or_external_id}/price-changes"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    return request.send(this.requestCtx, PriceChangeListSerializer.parse, requestOptions);
  }
}
