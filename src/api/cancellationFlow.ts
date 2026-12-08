// this file is @generated

import {
  type CancellationConfirmed,
  CancellationConfirmedSerializer,
} from "../models/cancellationConfirmed.js";
import {
  type CancellationReasonInput,
  CancellationReasonInputSerializer,
} from "../models/cancellationReasonInput.js";
import {
  type CancellationReasonRecorded,
  CancellationReasonRecordedSerializer,
} from "../models/cancellationReasonRecorded.js";
import {
  type CancellationSession,
  CancellationSessionSerializer,
} from "../models/cancellationSession.js";
import {
  type RetentionOfferAccepted,
  RetentionOfferAcceptedSerializer,
} from "../models/retentionOfferAccepted.js";
import {
  type RetentionSettings,
  RetentionSettingsSerializer,
} from "../models/retentionSettings.js";
import {
  type UpdateRetentionSettings,
  UpdateRetentionSettingsSerializer,
} from "../models/updateRetentionSettings.js";
import { CancellationFlowRetentionOffers } from "./cancellationFlowRetentionOffers.js";
import { CancellationFlowRetentionReasons } from "./cancellationFlowRetentionReasons.js";
import type { APIPromise } from "../apiPromise.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `acceptOffer`. */
export interface CancellationFlowAcceptOfferOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey?: string | undefined;
}

/** The query and header parameters of `confirm`. */
export interface CancellationFlowConfirmOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey?: string | undefined;
}

/** The query and header parameters of `submitReason`. */
export interface CancellationFlowSubmitReasonOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey?: string | undefined;
}

/** The query and header parameters of `start`. */
export interface CancellationFlowStartOptions {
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
 * The cancellation flow operations, reached through the client's `cancellationFlow`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class CancellationFlow {
  private _retentionOffers?: CancellationFlowRetentionOffers;
  private _retentionReasons?: CancellationFlowRetentionReasons;
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /** The retention offers operations. */
  public get retentionOffers(): CancellationFlowRetentionOffers {
    this._retentionOffers ??= new CancellationFlowRetentionOffers(this.requestCtx);
    return this._retentionOffers;
  }

  /** The retention reasons operations. */
  public get retentionReasons(): CancellationFlowRetentionReasons {
    this._retentionReasons ??= new CancellationFlowRetentionReasons(this.requestCtx);
    return this._retentionReasons;
  }

  /**
   * Accept the retention offer
   *
   * Plan feature.
   *
   * Applies the offer presented for the session's reason and closes the session; the subscription
   * stays.
   */
  public acceptOffer(
    id: string,
    options?: CancellationFlowAcceptOfferOptions,
    requestOptions?: RequestOptions
  ): APIPromise<RetentionOfferAccepted> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/cancellation-sessions/{id}/accept"
    );

    request.setPathParam("id", id);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(
      this.requestCtx,
      RetentionOfferAcceptedSerializer.parse,
      requestOptions
    );
  }

  /**
   * Confirm the cancellation
   *
   * Plan feature.
   *
   * Cancels the subscription at the end of its period and closes the session with the reason
   * given.
   */
  public confirm(
    id: string,
    options?: CancellationFlowConfirmOptions,
    requestOptions?: RequestOptions
  ): APIPromise<CancellationConfirmed> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/cancellation-sessions/{id}/confirm"
    );

    request.setPathParam("id", id);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(
      this.requestCtx,
      CancellationConfirmedSerializer.parse,
      requestOptions
    );
  }

  /**
   * Submit a cancellation reason
   *
   * Plan feature.
   *
   * Records why the customer is leaving and returns the offer configured for that reason, when the
   * customer may be given it.
   */
  public submitReason(
    id: string,
    cancellationReasonInput: CancellationReasonInput,
    options?: CancellationFlowSubmitReasonOptions,
    requestOptions?: RequestOptions
  ): APIPromise<CancellationReasonRecorded> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/cancellation-sessions/{id}/reason"
    );

    request.setPathParam("id", id);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    request.setBody(CancellationReasonInputSerializer.serialize(cancellationReasonInput));
    return request.send(
      this.requestCtx,
      CancellationReasonRecordedSerializer.parse,
      requestOptions
    );
  }

  /**
   * Get the cancel flow's settings
   *
   * Plan feature.
   *
   * Whether the flow runs, and how long a customer offered to stay waits for another offer.
   */
  public retrieveSettings(
    requestOptions?: RequestOptions
  ): APIPromise<RetentionSettings> {
    const request = new MeteroidRequest("GET", "/api/v2/retention-settings");

    return request.send(
      this.requestCtx,
      RetentionSettingsSerializer.parse,
      requestOptions
    );
  }

  /**
   * Update the cancel flow's settings
   *
   * Plan feature.
   *
   * A merge patch. Turning the flow on, or changing the cooldown while it may run, needs the flow
   * in your plan; turning it off never does.
   */
  public updateSettings(
    updateRetentionSettings: UpdateRetentionSettings,
    requestOptions?: RequestOptions
  ): APIPromise<RetentionSettings> {
    const request = new MeteroidRequest("PATCH", "/api/v2/retention-settings");

    request.setBody(UpdateRetentionSettingsSerializer.serialize(updateRetentionSettings));
    return request.send(
      this.requestCtx,
      RetentionSettingsSerializer.parse,
      requestOptions
    );
  }

  /**
   * Start a cancellation flow
   *
   * Plan feature.
   *
   * Opens a cancellation session for the subscription and returns the reasons to ask for. When
   * `enabled` is false, there is no flow to run: cancel the subscription directly.
   */
  public start(
    idOrExternalId: string,
    options?: CancellationFlowStartOptions,
    requestOptions?: RequestOptions
  ): APIPromise<CancellationSession> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/subscriptions/{id_or_external_id}/cancellation-flow"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(
      this.requestCtx,
      CancellationSessionSerializer.parse,
      requestOptions
    );
  }
}
