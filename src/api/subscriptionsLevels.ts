// this file is @generated

import { type ChangeLevel, ChangeLevelSerializer } from "../models/changeLevel.js";
import { type ChangePreview, ChangePreviewSerializer } from "../models/changePreview.js";
import { type ChangeResult, ChangeResultSerializer } from "../models/changeResult.js";
import type { APIPromise } from "../apiPromise.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `update`. */
export interface SubscriptionsLevelsUpdateOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey: string;
}

/**
 * The subscriptions levels operations, reached through the client's `subscriptions.levels`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class SubscriptionsLevels {
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /**
   * Change a level
   *
   * Moves a usage-levels charge, named by its product, to another of its levels (`included`): a
   * higher level applies at once, prorated; a lower one at the period's end. An `Idempotency-Key`
   * is required.
   */
  public update(
    idOrExternalId: string,
    product: string,
    changeLevel: ChangeLevel,
    options: SubscriptionsLevelsUpdateOptions,
    requestOptions?: RequestOptions
  ): APIPromise<ChangeResult> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/subscriptions/{id_or_external_id}/levels/{product}"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setPathParam("product", product);
    request.setHeaderParam("Idempotency-Key", options.idempotencyKey);
    request.setBody(ChangeLevelSerializer.serialize(changeLevel));
    return request.send(this.requestCtx, ChangeResultSerializer.parse, requestOptions);
  }

  /**
   * Preview a level change
   *
   * What moving a usage-levels charge, named by its product, to another of its levels
   * (`included`) would bill and leave, nothing written. Without `when` a higher level applies at
   * once and a lower one at the period's end; a higher level at `period_end` or a lower one
   * `immediate` is refused (`422 when_refused`). No `Idempotency-Key` is taken.
   */
  public preview(
    idOrExternalId: string,
    product: string,
    changeLevel: ChangeLevel,
    requestOptions?: RequestOptions
  ): APIPromise<ChangePreview> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/subscriptions/{id_or_external_id}/levels/{product}/preview"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setPathParam("product", product);
    request.setBody(ChangeLevelSerializer.serialize(changeLevel));
    return request.send(this.requestCtx, ChangePreviewSerializer.parse, requestOptions);
  }
}
