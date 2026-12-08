// this file is @generated

import {
  type CreateRetentionOffer,
  CreateRetentionOfferSerializer,
} from "../models/createRetentionOffer.js";
import {
  type RetentionOfferDefinition,
  RetentionOfferDefinitionSerializer,
} from "../models/retentionOfferDefinition.js";
import {
  type RetentionOfferList,
  RetentionOfferListSerializer,
} from "../models/retentionOfferList.js";
import {
  type UpdateRetentionOffer,
  UpdateRetentionOfferSerializer,
} from "../models/updateRetentionOffer.js";
import type { APIPromise } from "../apiPromise.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `list`. */
export interface CancellationFlowRetentionOffersListOptions {
  /** The archived too, after the live; false by default. */
  includeArchived?: boolean | undefined;
}

/** The query and header parameters of `create`. */
export interface CancellationFlowRetentionOffersCreateOptions {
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
export interface CancellationFlowRetentionOffersArchiveOptions {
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
 * The cancellation flow retention offers operations, reached through the client's `cancellationFlow.retentionOffers`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class CancellationFlowRetentionOffers {
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /**
   * List retention offers
   *
   * Plan feature.
   *
   * The offers the cancel flow can make, newest first; the archived too with
   * `include_archived=true`.
   */
  public list(
    options?: CancellationFlowRetentionOffersListOptions,
    requestOptions?: RequestOptions
  ): APIPromise<RetentionOfferList> {
    const request = new MeteroidRequest("GET", "/api/v2/retention-offers");

    request.setQueryParam("include_archived", options?.includeArchived);
    return request.send(
      this.requestCtx,
      RetentionOfferListSerializer.parse,
      requestOptions
    );
  }

  /**
   * Create a retention offer
   *
   * Plan feature.
   *
   * An offer the cancel flow makes for the reasons naming it: a discount coupon, a plan change, an
   * offer of the catalog, or a call from the team.
   */
  public create(
    createRetentionOffer: CreateRetentionOffer,
    options?: CancellationFlowRetentionOffersCreateOptions,
    requestOptions?: RequestOptions
  ): APIPromise<RetentionOfferDefinition> {
    const request = new MeteroidRequest("POST", "/api/v2/retention-offers");

    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    request.setBody(CreateRetentionOfferSerializer.serialize(createRetentionOffer));
    return request.send(
      this.requestCtx,
      RetentionOfferDefinitionSerializer.parse,
      requestOptions
    );
  }

  /**
   * Get a retention offer
   *
   * Plan feature.
   *
   * An offer of the cancel flow, archived or not.
   */
  public retrieve(
    id: string,
    requestOptions?: RequestOptions
  ): APIPromise<RetentionOfferDefinition> {
    const request = new MeteroidRequest("GET", "/api/v2/retention-offers/{id}");

    request.setPathParam("id", id);
    return request.send(
      this.requestCtx,
      RetentionOfferDefinitionSerializer.parse,
      requestOptions
    );
  }

  /**
   * Update a retention offer
   *
   * Plan feature.
   *
   * A merge patch of a live offer; its kind is fixed. The reasons naming it make it as edited.
   */
  public update(
    id: string,
    updateRetentionOffer: UpdateRetentionOffer,
    requestOptions?: RequestOptions
  ): APIPromise<RetentionOfferDefinition> {
    const request = new MeteroidRequest("PATCH", "/api/v2/retention-offers/{id}");

    request.setPathParam("id", id);
    request.setBody(UpdateRetentionOfferSerializer.serialize(updateRetentionOffer));
    return request.send(
      this.requestCtx,
      RetentionOfferDefinitionSerializer.parse,
      requestOptions
    );
  }

  /**
   * Archive a retention offer
   *
   * Plan feature.
   *
   * The flow makes it no more: the reasons naming it make none. Repeating it changes nothing.
   */
  public archive(
    id: string,
    options?: CancellationFlowRetentionOffersArchiveOptions,
    requestOptions?: RequestOptions
  ): APIPromise<RetentionOfferDefinition> {
    const request = new MeteroidRequest("POST", "/api/v2/retention-offers/{id}/archive");

    request.setPathParam("id", id);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(
      this.requestCtx,
      RetentionOfferDefinitionSerializer.parse,
      requestOptions
    );
  }
}
