// this file is @generated

import {
  type LitellmIngestResult,
  LitellmIngestResultSerializer,
} from "../models/litellmIngestResult.js";
import { type OtlpTraces, OtlpTracesSerializer } from "../models/otlpTraces.js";
import {
  type OtlpTracesResponse,
  OtlpTracesResponseSerializer,
} from "../models/otlpTracesResponse.js";
import type { APIPromise } from "../apiPromise.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `ingestLitellmLogs`. */
export interface AiIngestLitellmLogsOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey?: string | undefined;
}

/** The query and header parameters of `exportTraces`. */
export interface AiExportTracesOptions {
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
 * The ai operations, reached through the client's `ai`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class Ai {
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /**
   * Ingest LiteLLM logs
   *
   * Plan feature.
   *
   * Bills the calls LiteLLM's generic API logger sends, one `llm_tokens` event per token class,
   * keyed by call id and start time so a resent batch bills once. `Meteroid-Customer-From` picks
   * the customer's identity, `customer_org_alias,team_id` by default.
   */
  public ingestLitellmLogs(
    body: { [key: string]: unknown }[],
    options?: AiIngestLitellmLogsOptions,
    requestOptions?: RequestOptions
  ): APIPromise<LitellmIngestResult> {
    const request = new MeteroidRequest("POST", "/api/v2/events/litellm");

    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    request.setBody(body);
    return request.send(
      this.requestCtx,
      LitellmIngestResultSerializer.parse,
      requestOptions
    );
  }

  /**
   * Export OTLP traces
   *
   * Plan feature.
   *
   * Bills the LLM spans of an OTLP/HTTP trace export, one `llm_tokens` event per token class,
   * keyed by request id and span start so a resent batch bills once. The `Meteroid-*` headers
   * choose where the customer and request id are read, by default `meteroid.customer`, then
   * LiteLLM's organization alias and team id.
   */
  public exportTraces(
    otlpTraces: OtlpTraces,
    options?: AiExportTracesOptions,
    requestOptions?: RequestOptions
  ): APIPromise<OtlpTracesResponse> {
    const request = new MeteroidRequest("POST", "/api/v2/events/otlp/v1/traces");

    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    request.setBody(OtlpTracesSerializer.serialize(otlpTraces));
    return request.send(
      this.requestCtx,
      OtlpTracesResponseSerializer.parse,
      requestOptions
    );
  }
}
