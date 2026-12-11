// this file is @generated

import { type Plan, PlanSerializer } from "../models/plan.js";
import { type PlanDraft, PlanDraftSerializer } from "../models/planDraft.js";
import {
  type PlanPhasesInput,
  PlanPhasesInputSerializer,
} from "../models/planPhasesInput.js";
import { type QuoteTerm, QuoteTermSerializer } from "../models/quoteTerm.js";
import type { APIPromise } from "../apiPromise.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `publish`. */
export interface PlansDraftPublishOptions {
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
 * The plans draft operations, reached through the client's `plans.draft`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class PlansDraft {
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /**
   * Write the draft
   *
   * The whole draft: options, charges, terms and rows. Creates a draft with the next version
   * number, or replaces the existing one, keeping its number. Rows left out, the billing day and
   * what happens once credit runs out are carried over from the draft, else the active version.
   * Sending the same body again is safe.
   */
  public update(
    idOrCode: string,
    planDraft: PlanDraft,
    requestOptions?: RequestOptions
  ): APIPromise<Plan> {
    const request = new MeteroidRequest("PUT", "/api/v2/plans/{id_or_code}/draft");

    request.setPathParam("id_or_code", idOrCode);
    request.setBody(PlanDraftSerializer.serialize(planDraft));
    return request.send(this.requestCtx, PlanSerializer.parse, requestOptions);
  }

  /**
   * Discard the draft
   *
   * The plan keeps its published versions; a plan never published goes with its draft.
   */
  public delete(idOrCode: string, requestOptions?: RequestOptions): APIPromise<void> {
    const request = new MeteroidRequest("DELETE", "/api/v2/plans/{id_or_code}/draft");

    request.setPathParam("id_or_code", idOrCode);
    return request.sendNoResponseBody(this.requestCtx, requestOptions);
  }

  /**
   * Set the draft's phase template
   *
   * Plan feature.
   *
   * The phases a subscription to the version follows from its billing start, unless its creation
   * states its own (`phases` on `POST /subscriptions`): replaced whole, `[]` removes them. Each
   * phase starts `offset_months` after the billing start, a whole number of every period its
   * charges bill on; it names the version's charges by product code or id (`plan_charge`), or
   * those of the plan it or an earlier phase switches to. A seat floor the phase at offset 0 sets
   * is restated by each later phase. Subscriptions already created keep their phases; the draft
   * written again with `PUT …/draft` keeps the template. A plan sold in several currencies takes no
   * amount (a price, a minimum, an add-on's price): set those on each subscription. Phases, and a
   * phase minimum, are features of the organization's plan (`403`).
   */
  public updatePhases(
    idOrCode: string,
    planPhasesInput: PlanPhasesInput,
    requestOptions?: RequestOptions
  ): APIPromise<Plan> {
    const request = new MeteroidRequest("PUT", "/api/v2/plans/{id_or_code}/draft/phases");

    request.setPathParam("id_or_code", idOrCode);
    request.setBody(PlanPhasesInputSerializer.serialize(planPhasesInput));
    return request.send(this.requestCtx, PlanSerializer.parse, requestOptions);
  }

  /**
   * Publish the draft
   *
   * Makes the draft the active version. A draft reading the same as the active version is
   * discarded instead, and the active version returned: `200` either way.
   */
  public publish(
    idOrCode: string,
    options?: PlansDraftPublishOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Plan> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/plans/{id_or_code}/draft/publish"
    );

    request.setPathParam("id_or_code", idOrCode);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(this.requestCtx, PlanSerializer.parse, requestOptions);
  }

  /**
   * Set the draft's default term
   *
   * Plan feature.
   *
   * The contract term a subscription to the version signs, unless its creation states its own
   * (`term` on `POST /subscriptions`): its length and renewal a whole number of every period the
   * version's charges bill on, its notice shorter than the term. The draft written again with
   * `PUT …/draft` keeps it. Needs contract terms; a lock-in or an early-termination fee, full
   * contract terms (`403`).
   */
  public updateTerm(
    idOrCode: string,
    quoteTerm: QuoteTerm,
    requestOptions?: RequestOptions
  ): APIPromise<Plan> {
    const request = new MeteroidRequest("PUT", "/api/v2/plans/{id_or_code}/draft/term");

    request.setPathParam("id_or_code", idOrCode);
    request.setBody(QuoteTermSerializer.serialize(quoteTerm));
    return request.send(this.requestCtx, PlanSerializer.parse, requestOptions);
  }

  /**
   * Remove the draft's default term
   *
   * Plan feature.
   *
   * Subscriptions to the version then run until cancelled, unless their creation states a term.
   */
  public deleteTerm(idOrCode: string, requestOptions?: RequestOptions): APIPromise<Plan> {
    const request = new MeteroidRequest(
      "DELETE",
      "/api/v2/plans/{id_or_code}/draft/term"
    );

    request.setPathParam("id_or_code", idOrCode);
    return request.send(this.requestCtx, PlanSerializer.parse, requestOptions);
  }
}
