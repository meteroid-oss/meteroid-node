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
   * For LiteLLM's generic API logger (`callbacks: ["generic_api"]`): a JSON array
   * (`json_array`), one payload (`single`) or NDJSON. Each successful call becomes one
   * `llm_tokens` event per token class, `event_id` `<litellm_call_id>:<class>`, so a resent batch
   * bills once. `Meteroid-Customer-From` names where the customer's external id is (default
   * `customer_org_alias,end_user,team_alias`; also `customer_member_id`, `team_id`, `user_id`,
   * `key_alias`); `Meteroid-Event-Code` sets the event code. Payloads with no known customer are
   * in `rejected`.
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
   * Bills the LLM calls in an AI gateway's OTLP/HTTP trace export (endpoint
   * `/api/v2/events/otlp`): protobuf or JSON, gzipped or not, answered in kind. Each span with
   * `gen_ai.usage.*` token attributes becomes one `llm_tokens` event per token class, `event_id`
   * `<request id>:<class>`, so a resent batch bills once. Other spans are ignored.
   *
   * - `Meteroid-Customer-From`: attributes holding the customer's external id (default
   *   `meteroid.customer`, then LiteLLM's organization alias, end user and team alias).
   * - `Meteroid-Request-Id-From`: default `litellm.call_id`, `gen_ai.request.id`, else
   *   `<trace id>-`.
   * - `Meteroid-Event-Code`: another event code.
   * - `Meteroid-Input-Excludes-Cache`: providers (`gen_ai.provider.name`, `*` for all) whose
   *   input tokens exclude the cache.
   *
   * Spans with no known customer are counted in `partialSuccess.rejectedSpans`.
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
