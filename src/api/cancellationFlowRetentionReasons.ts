// this file is @generated

import {
  type CreateRetentionReason,
  CreateRetentionReasonSerializer,
} from "../models/createRetentionReason.js";
import {
  type ReorderRetentionReasons,
  ReorderRetentionReasonsSerializer,
} from "../models/reorderRetentionReasons.js";
import {
  type RetentionReason,
  RetentionReasonSerializer,
} from "../models/retentionReason.js";
import {
  type RetentionReasonList,
  RetentionReasonListSerializer,
} from "../models/retentionReasonList.js";
import {
  type UpdateRetentionReason,
  UpdateRetentionReasonSerializer,
} from "../models/updateRetentionReason.js";
import type { APIPromise } from "../apiPromise.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `list`. */
export interface CancellationFlowRetentionReasonsListOptions {
  /** The archived too, after the live; false by default. */
  includeArchived?: boolean | undefined;
}

/** The query and header parameters of `create`. */
export interface CancellationFlowRetentionReasonsCreateOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey?: string | undefined;
}

/** The query and header parameters of `reorder`. */
export interface CancellationFlowRetentionReasonsReorderOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey?: string | undefined;
}

/** The query and header parameters of `archive`. */
export interface CancellationFlowRetentionReasonsArchiveOptions {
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
 * The cancellation flow retention reasons operations, reached through the client's `cancellationFlow.retentionReasons`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class CancellationFlowRetentionReasons {
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /**
   * List retention reasons
   *
   * Plan feature.
   *
   * The reasons the cancel flow asks, in its order; the archived too, after them, with
   * `include_archived=true`.
   */
  public list(
    options?: CancellationFlowRetentionReasonsListOptions,
    requestOptions?: RequestOptions
  ): APIPromise<RetentionReasonList> {
    const request = new MeteroidRequest("GET", "/api/v2/retention-reasons");

    request.setQueryParam("include_archived", options?.includeArchived);
    return request.send(
      this.requestCtx,
      RetentionReasonListSerializer.parse,
      requestOptions
    );
  }

  /**
   * Create a retention reason
   *
   * Plan feature.
   *
   * A reason the cancel flow asks, last in its order, with the offer it makes for it.
   */
  public create(
    createRetentionReason: CreateRetentionReason,
    options?: CancellationFlowRetentionReasonsCreateOptions,
    requestOptions?: RequestOptions
  ): APIPromise<RetentionReason> {
    const request = new MeteroidRequest("POST", "/api/v2/retention-reasons");

    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    request.setBody(CreateRetentionReasonSerializer.serialize(createRetentionReason));
    return request.send(this.requestCtx, RetentionReasonSerializer.parse, requestOptions);
  }

  /**
   * Reorder retention reasons
   *
   * Plan feature.
   *
   * Sets the order the flow asks its live reasons in: every live reason, each once.
   */
  public reorder(
    reorderRetentionReasons: ReorderRetentionReasons,
    options?: CancellationFlowRetentionReasonsReorderOptions,
    requestOptions?: RequestOptions
  ): APIPromise<RetentionReasonList> {
    const request = new MeteroidRequest("POST", "/api/v2/retention-reasons/reorder");

    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    request.setBody(ReorderRetentionReasonsSerializer.serialize(reorderRetentionReasons));
    return request.send(
      this.requestCtx,
      RetentionReasonListSerializer.parse,
      requestOptions
    );
  }

  /**
   * Get a retention reason
   *
   * Plan feature.
   *
   * A reason of the cancel flow, archived or not.
   */
  public retrieve(
    id: string,
    requestOptions?: RequestOptions
  ): APIPromise<RetentionReason> {
    const request = new MeteroidRequest("GET", "/api/v2/retention-reasons/{id}");

    request.setPathParam("id", id);
    return request.send(this.requestCtx, RetentionReasonSerializer.parse, requestOptions);
  }

  /**
   * Update a retention reason
   *
   * Plan feature.
   *
   * A merge patch of a live reason: its label, or the offer made for it.
   */
  public update(
    id: string,
    updateRetentionReason: UpdateRetentionReason,
    requestOptions?: RequestOptions
  ): APIPromise<RetentionReason> {
    const request = new MeteroidRequest("PATCH", "/api/v2/retention-reasons/{id}");

    request.setPathParam("id", id);
    request.setBody(UpdateRetentionReasonSerializer.serialize(updateRetentionReason));
    return request.send(this.requestCtx, RetentionReasonSerializer.parse, requestOptions);
  }

  /**
   * Archive a retention reason
   *
   * Plan feature.
   *
   * The flow asks it no more; the sessions that recorded it keep it. Repeating it changes nothing.
   */
  public archive(
    id: string,
    options?: CancellationFlowRetentionReasonsArchiveOptions,
    requestOptions?: RequestOptions
  ): APIPromise<RetentionReason> {
    const request = new MeteroidRequest("POST", "/api/v2/retention-reasons/{id}/archive");

    request.setPathParam("id", id);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(this.requestCtx, RetentionReasonSerializer.parse, requestOptions);
  }
}
