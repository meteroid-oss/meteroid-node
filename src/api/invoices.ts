// this file is @generated

import type { EInvoicingStatus } from "../models/eInvoicingStatus.js";
import { type Invoice, InvoiceSerializer } from "../models/invoice.js";
import {
  type InvoiceCustomPropertiesRequest,
  InvoiceCustomPropertiesRequestSerializer,
} from "../models/invoiceCustomPropertiesRequest.js";
import {
  type InvoiceListResponse,
  InvoiceListResponseSerializer,
} from "../models/invoiceListResponse.js";
import type { InvoiceStatus } from "../models/invoiceStatus.js";
import {
  type RecordInvoicePaymentRequest,
  RecordInvoicePaymentRequestSerializer,
} from "../models/recordInvoicePaymentRequest.js";
import type { SubscriptionId } from "../models/subscriptionId.js";
import { type Transaction, TransactionSerializer } from "../models/transaction.js";
import { InvoicesPayments } from "./invoicesPayments.js";
import type { APIPromise } from "../apiPromise.js";
import { PagePromise } from "../pagination.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";
import type { BinaryResponse } from "../streaming.js";

/** The query and header parameters of `list`. */
export interface InvoicesListOptions {
  /** Filter by customer ID or alias */
  customerId?: string | undefined;
  subscriptionId?: SubscriptionId | undefined;
  statuses?: InvoiceStatus[] | undefined;
  /**
   * Only invoices whose e-invoice was generated, or failed. Invoices from entities that
   * had not opted in carry no status and match neither.
   */
  einvoicingStatus?: EInvoicingStatus | undefined;
  /** Sort order. Format: `column.direction`. Allowed columns: `invoice_number`, `customer_name`, `amount`, `invoice_date`, `status`, `payment_status`. Direction: `asc` or `desc`. Default: `invoice_date.desc`. */
  orderBy?: string | undefined;
  /** Page number (0-indexed) */
  page?: number | undefined;
  /** Number of items per page */
  perPage?: number | undefined;
}

/** The query and header parameters of `markPaid`. */
export interface InvoicesMarkPaidOptions {
  /** Required; reuse it only to retry the same request */
  idempotencyKey: string;
}

/** The query and header parameters of `markUncollectible`. */
export interface InvoicesMarkUncollectibleOptions {
  /** Required; reuse it only to retry the same request */
  idempotencyKey: string;
}

/** The invoices operations, reached through the client's `invoices`. */
export class Invoices {
  private _payments?: InvoicesPayments;
  /** @internal */
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /** The payments operations. */
  public get payments(): InvoicesPayments {
    this._payments ??= new InvoicesPayments(this.requestCtx);
    return this._payments;
  }

  /**
   * List invoices with optional filtering by customer, subscription, or status.
   *
   * Await it for the first page: the response body, its properties read on the page, with
   * `items`, `hasNextPage()`, `getNextPage()` and `iterPages()`. Or iterate it with `for await`
   * over every item of every page, fetched on demand.
   */
  public list(
    options?: InvoicesListOptions,
    requestOptions?: RequestOptions
  ): PagePromise<InvoiceListResponse, Invoice> {
    return new PagePromise<InvoiceListResponse, Invoice>(
      {
        style: "page",
        items: (page) => page.data,
        totalPages: (page) => page.paginationMeta?.totalPages,
        firstPage: 0,
        fetch: (page) => this.#list({ ...options, page: page }, requestOptions),
      },
      options?.page
    );
  }

  #list(
    options?: InvoicesListOptions,
    requestOptions?: RequestOptions
  ): APIPromise<InvoiceListResponse> {
    const request = new MeteroidRequest("GET", "/api/v1/invoices");

    request.setQueryParam("customer_id", options?.customerId);
    request.setQueryParam("subscription_id", options?.subscriptionId);
    request.setExplodedQueryParam("statuses", options?.statuses);
    request.setQueryParam("einvoicing_status", options?.einvoicingStatus);
    request.setQueryParam("order_by", options?.orderBy);
    request.setQueryParam("page", options?.page);
    request.setQueryParam("per_page", options?.perPage);
    return request.send(
      this.requestCtx,
      InvoiceListResponseSerializer.parse,
      requestOptions
    );
  }

  /**
   * Get invoice
   *
   * Retrieve a single invoice with its payment transactions.
   */
  public retrieve(
    invoiceId: string,
    requestOptions?: RequestOptions
  ): APIPromise<Invoice> {
    const request = new MeteroidRequest("GET", "/api/v1/invoices/{invoice_id}");

    request.setPathParam("invoice_id", invoiceId);
    return request.send(this.requestCtx, InvoiceSerializer.parse, requestOptions);
  }

  /**
   * Update invoice custom properties
   *
   * Merge custom property values onto an invoice (send a key with `null` to remove it).
   * Values are validated against the tenant's `INVOICE` property definitions. Allowed at any
   * status — custom properties are external workflow metadata and stay editable after the invoice
   * is finalized.
   */
  public updateCustomProperties(
    invoiceId: string,
    invoiceCustomPropertiesRequest: InvoiceCustomPropertiesRequest,
    requestOptions?: RequestOptions
  ): APIPromise<Invoice> {
    const request = new MeteroidRequest(
      "PATCH",
      "/api/v1/invoices/{invoice_id}/custom-properties"
    );

    request.setPathParam("invoice_id", invoiceId);
    request.setBody(
      InvoiceCustomPropertiesRequestSerializer.serialize(invoiceCustomPropertiesRequest)
    );
    return request.send(this.requestCtx, InvoiceSerializer.parse, requestOptions);
  }

  /**
   * Download invoice PDF
   *
   * Download the PDF document for an invoice.
   */
  public download(
    invoiceId: string,
    requestOptions?: RequestOptions
  ): APIPromise<BinaryResponse> {
    const request = new MeteroidRequest("GET", "/api/v1/invoices/{invoice_id}/download");

    request.setPathParam("invoice_id", invoiceId);
    return request.sendBinary(this.requestCtx, requestOptions);
  }

  /**
   * Mark an invoice as paid
   *
   * Record an external payment for the entire remaining balance of a finalized invoice. The amount
   * must match the remaining balance.
   */
  public markPaid(
    invoiceId: string,
    recordInvoicePaymentRequest: RecordInvoicePaymentRequest,
    options: InvoicesMarkPaidOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Transaction> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v1/invoices/{invoice_id}/mark-paid"
    );

    request.setPathParam("invoice_id", invoiceId);
    request.setHeaderParam("Idempotency-Key", options.idempotencyKey);
    request.setBody(
      RecordInvoicePaymentRequestSerializer.serialize(recordInvoicePaymentRequest)
    );
    return request.send(this.requestCtx, TransactionSerializer.parse, requestOptions);
  }

  /**
   * Mark an invoice as uncollectible
   *
   * Transition a finalized invoice to uncollectible and stop its payment reminders.
   */
  public markUncollectible(
    invoiceId: string,
    options: InvoicesMarkUncollectibleOptions,
    requestOptions?: RequestOptions
  ): APIPromise<void> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v1/invoices/{invoice_id}/mark-uncollectible"
    );

    request.setPathParam("invoice_id", invoiceId);
    request.setHeaderParam("Idempotency-Key", options.idempotencyKey);
    return request.sendNoResponseBody(this.requestCtx, requestOptions);
  }

  /**
   * Refresh invoice
   *
   * Recompute a draft invoice against current usage, credits, coupons and tax, and return it.
   * Drafts are also refreshed periodically in the background; use this to force it, e.g. after
   * ingesting late events. Rejected while a payment for the invoice is in progress or when the
   * invoice was merged into a consolidated parent.
   */
  public refresh(
    invoiceId: string,
    requestOptions?: RequestOptions
  ): APIPromise<Invoice> {
    const request = new MeteroidRequest("POST", "/api/v1/invoices/{invoice_id}/refresh");

    request.setPathParam("invoice_id", invoiceId);
    return request.send(this.requestCtx, InvoiceSerializer.parse, requestOptions);
  }

  /**
   * Download invoice e-invoice XML
   *
   * Download the structured e-invoice (EN 16931 XML) issued with an invoice. For
   * Factur-X the same XML is also embedded in the PDF.
   */
  public downloadXml(
    invoiceId: string,
    requestOptions?: RequestOptions
  ): APIPromise<BinaryResponse> {
    const request = new MeteroidRequest("GET", "/api/v1/invoices/{invoice_id}/xml");

    request.setPathParam("invoice_id", invoiceId);
    return request.sendBinary(this.requestCtx, requestOptions);
  }
}
