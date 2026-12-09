// this file is @generated

import { type Invoice, InvoiceSerializer } from "../models/invoice.js";
import { type RecordPayment, RecordPaymentSerializer } from "../models/recordPayment.js";
import {
  type ReversePayment,
  ReversePaymentSerializer,
} from "../models/reversePayment.js";
import type { APIPromise } from "../apiPromise.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `create`. */
export interface InvoicesPaymentsCreateOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey: string;
}

/** The query and header parameters of `reverse`. */
export interface InvoicesPaymentsReverseOptions {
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
 * The invoices payments operations, reached through the client's `invoices.payments`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class InvoicesPayments {
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /**
   * Record a payment
   *
   * Records a payment received outside Meteroid, in part or in whole: paying what is due makes
   * the invoice paid. A written-off invoice takes it too: it is `finalized` again, collected as
   * before it was written off. An `Idempotency-Key` is required: a retry never records it twice.
   */
  public create(
    id: string,
    recordPayment: RecordPayment,
    options: InvoicesPaymentsCreateOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Invoice> {
    const request = new MeteroidRequest("POST", "/api/v2/invoices/{id}/payments");

    request.setPathParam("id", id);
    request.setHeaderParam("Idempotency-Key", options.idempotencyKey);
    request.setBody(RecordPaymentSerializer.serialize(recordPayment));
    return request.send(this.requestCtx, InvoiceSerializer.parse, requestOptions);
  }

  /**
   * Reverse a payment
   *
   * Records that a payment recorded by hand was clawed back in whole (returned, charged back…).
   * An `Idempotency-Key` is required.
   */
  public reverse(
    id: string,
    paymentId: string,
    reversePayment: ReversePayment,
    options: InvoicesPaymentsReverseOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Invoice> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/invoices/{id}/payments/{payment_id}/reverse"
    );

    request.setPathParam("id", id);
    request.setPathParam("payment_id", paymentId);
    request.setHeaderParam("Idempotency-Key", options.idempotencyKey);
    request.setBody(ReversePaymentSerializer.serialize(reversePayment));
    return request.send(this.requestCtx, InvoiceSerializer.parse, requestOptions);
  }
}
