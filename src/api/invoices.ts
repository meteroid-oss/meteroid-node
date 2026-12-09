// this file is @generated

import { type CreateInvoice, CreateInvoiceSerializer } from "../models/createInvoice.js";
import { type Invoice, InvoiceSerializer } from "../models/invoice.js";
import { type InvoiceList, InvoiceListSerializer } from "../models/invoiceList.js";
import {
  type InvoicePaymentLink,
  InvoicePaymentLinkSerializer,
} from "../models/invoicePaymentLink.js";
import type { InvoiceStatus } from "../models/invoiceStatus.js";
import { type MarkPaid, MarkPaidSerializer } from "../models/markPaid.js";
import type { Order } from "../models/order.js";
import type { PaymentStatus } from "../models/paymentStatus.js";
import { type UpdateInvoice, UpdateInvoiceSerializer } from "../models/updateInvoice.js";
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
  /** Only this customer's: its id or external id. */
  customer?: string | undefined;
  /**
   * Only this subscription's, by id or external id; with the consolidated invoices its drafts
   * were merged into.
   */
  subscription?: string | undefined;
  /**
   * Only those in one of these statuses: repeat the parameter for several
   * (`?status=draft&status=finalized`).
   */
  status?: InvoiceStatus[] | undefined;
  /** Only those in one of these payment statuses; repeat the parameter for several. */
  paymentStatus?: PaymentStatus[] | undefined;
  /** ISO 4217, like `EUR`. */
  currency?: string | undefined;
  /** Only those finalized after this moment (RFC 3339). */
  issuedAfter?: Date | undefined;
  /**
   * Only those whose `updated_at` is after this moment (RFC 3339): created or changed since,
   * a draft's every edit included. A change can commit under a time earlier than one already
   * read: ask from the latest `updated_at` read minus 5 minutes, and skip what reads again
   * unchanged.
   */
  updatedAfter?: Date | undefined;
  /** Only those created after this moment (RFC 3339). */
  createdAfter?: Date | undefined;
  /** Only those created before this moment (RFC 3339). */
  createdBefore?: Date | undefined;
  /** How many items, 1 to 100; 20 by default. */
  limit?: number | undefined;
  /** The `next_cursor` of the previous page; omit it for the first page. Send it back as is, with the same filters and `order`: pages never repeat or skip an item as the list changes. A cursor from another list is refused (`422 validation_failed`, `invalid` at `after`). */
  after?: string | undefined;
  /** `desc`, newest first (the default), or `asc`, oldest first. */
  order?: Order | undefined;
}

/** The query and header parameters of `create`. */
export interface InvoicesCreateOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey: string;
}

/** The query and header parameters of `finalize`. */
export interface InvoicesFinalizeOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey?: string | undefined;
}

/** The query and header parameters of `markPaid`. */
export interface InvoicesMarkPaidOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey?: string | undefined;
}

/** The query and header parameters of `markUncollectible`. */
export interface InvoicesMarkUncollectibleOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey?: string | undefined;
}

/** The query and header parameters of `refresh`. */
export interface InvoicesRefreshOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey?: string | undefined;
}

/** The query and header parameters of `void`. */
export interface InvoicesVoidOptions {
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
 * The invoices operations, reached through the client's `invoices`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class Invoices {
  private _payments?: InvoicesPayments;
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /** The payments operations. */
  public get payments(): InvoicesPayments {
    this._payments ??= new InvoicesPayments(this.requestCtx);
    return this._payments;
  }

  /**
   * List invoices
   *
   * The tenant's invoices, newest first unless `order=asc`, paged by cursor, without what is read
   * on a single one (lines, payments, credit notes). An invoice merged into a consolidated one is listed under
   * its subscription only.
   *
   * Await it for the first page: the response body, its properties read on the page, with
   * `items`, `hasNextPage()`, `getNextPage()` and `iterPages()`. Or iterate it with `for await`
   * over every item of every page, fetched on demand.
   */
  public list(
    options?: InvoicesListOptions,
    requestOptions?: RequestOptions
  ): PagePromise<InvoiceList, Invoice> {
    return new PagePromise<InvoiceList, Invoice>(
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
    options?: InvoicesListOptions,
    requestOptions?: RequestOptions
  ): APIPromise<InvoiceList> {
    const request = new MeteroidRequest("GET", "/api/v2/invoices");

    request.setQueryParam("customer", options?.customer);
    request.setQueryParam("subscription", options?.subscription);
    request.setExplodedQueryParam("status", options?.status);
    request.setExplodedQueryParam("payment_status", options?.paymentStatus);
    request.setQueryParam("currency", options?.currency);
    request.setQueryParam("issued_after", options?.issuedAfter);
    request.setQueryParam("updated_after", options?.updatedAfter);
    request.setQueryParam("created_after", options?.createdAfter);
    request.setQueryParam("created_before", options?.createdBefore);
    request.setQueryParam("limit", options?.limit);
    request.setQueryParam("after", options?.after);
    request.setQueryParam("order", options?.order);
    return request.send(this.requestCtx, InvoiceListSerializer.parse, requestOptions);
  }

  /**
   * Create a one-off invoice
   *
   * An invoice written by hand to a customer, beside any subscription: its lines priced as
   * `quantity × unit_price`, each taxed at its `tax_rate`, totalled by the store as the dashboard's
   * editor prices them. A draft unless `status: finalized`, which issues it at once. An
   * `Idempotency-Key` is required: a retry never bills twice.
   */
  public create(
    createInvoice: CreateInvoice,
    options: InvoicesCreateOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Invoice> {
    const request = new MeteroidRequest("POST", "/api/v2/invoices");

    request.setHeaderParam("Idempotency-Key", options.idempotencyKey);
    request.setBody(CreateInvoiceSerializer.serialize(createInvoice));
    return request.send(this.requestCtx, InvoiceSerializer.parse, requestOptions);
  }

  /**
   * Get an invoice
   *
   * With its lines as they were billed (tiers, packages, dimension rates and levels as
   * sublines), its taxes, coupons, payments and credit notes. A draft reads as it would be issued
   * today.
   */
  public retrieve(id: string, requestOptions?: RequestOptions): APIPromise<Invoice> {
    const request = new MeteroidRequest("GET", "/api/v2/invoices/{id}");

    request.setPathParam("id", id);
    return request.send(this.requestCtx, InvoiceSerializer.parse, requestOptions);
  }

  /**
   * Update an invoice
   *
   * A JSON merge patch. Custom properties change at any status, `auto_collection` on a draft or
   * an unpaid issued invoice. On a draft, the lines, memo, purchase order and due date change too:
   * `lines` is the whole list, kept lines named by `id`, each priced as `quantity × unit_price`.
   * The draft then finalizes from these lines, no longer from usage. Refused while a payment of
   * the draft is in progress, and on a draft billing usage in credits.
   */
  public update(
    id: string,
    updateInvoice: UpdateInvoice,
    requestOptions?: RequestOptions
  ): APIPromise<Invoice> {
    const request = new MeteroidRequest("PATCH", "/api/v2/invoices/{id}");

    request.setPathParam("id", id);
    request.setBody(UpdateInvoiceSerializer.serialize(updateInvoice));
    return request.send(this.requestCtx, InvoiceSerializer.parse, requestOptions);
  }

  /**
   * Finalize a draft
   *
   * Issues it now: priced a last time, numbered, dated, then sent and collected as its
   * subscription or customer says. Its PDF follows shortly (`files.pdf`).
   */
  public finalize(
    id: string,
    options?: InvoicesFinalizeOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Invoice> {
    const request = new MeteroidRequest("POST", "/api/v2/invoices/{id}/finalize");

    request.setPathParam("id", id);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(this.requestCtx, InvoiceSerializer.parse, requestOptions);
  }

  /**
   * Mark an invoice paid
   *
   * Records the whole amount due as received outside Meteroid (a transfer, a check): the invoice
   * is paid, a written-off one `finalized` again. A part of it is recorded with `POST …/payments`.
   */
  public markPaid(
    id: string,
    markPaid: MarkPaid,
    options?: InvoicesMarkPaidOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Invoice> {
    const request = new MeteroidRequest("POST", "/api/v2/invoices/{id}/mark-paid");

    request.setPathParam("id", id);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    request.setBody(MarkPaidSerializer.serialize(markPaid));
    return request.send(this.requestCtx, InvoiceSerializer.parse, requestOptions);
  }

  /**
   * Mark an invoice uncollectible
   *
   * Writes off an issued invoice and stops its reminders. Marking it again changes nothing.
   */
  public markUncollectible(
    id: string,
    options?: InvoicesMarkUncollectibleOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Invoice> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/invoices/{id}/mark-uncollectible"
    );

    request.setPathParam("id", id);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(this.requestCtx, InvoiceSerializer.parse, requestOptions);
  }

  /**
   * Issue a payment link
   *
   * The hosted page where the customer pays an issued, unpaid invoice, as in its email and PDF.
   * Refused for a draft, void or written-off invoice (`invoice_not_finalized`), and for one
   * paid, carried forward or consolidated (`conflict`). Safe to retry: it returns the same link
   * while it lasts.
   */
  public createPaymentLink(
    id: string,
    requestOptions?: RequestOptions
  ): APIPromise<InvoicePaymentLink> {
    const request = new MeteroidRequest("POST", "/api/v2/invoices/{id}/payment-link");

    request.setPathParam("id", id);
    return request.send(
      this.requestCtx,
      InvoicePaymentLinkSerializer.parse,
      requestOptions
    );
  }

  /**
   * Download an invoice's PDF
   *
   * `404` until it is generated, shortly after the invoice is issued: see `files.pdf`.
   */
  public downloadPdf(
    id: string,
    requestOptions?: RequestOptions
  ): APIPromise<BinaryResponse> {
    const request = new MeteroidRequest("GET", "/api/v2/invoices/{id}/pdf");

    request.setPathParam("id", id);
    return request.sendBinary(this.requestCtx, requestOptions);
  }

  /**
   * Refresh a draft
   *
   * Prices the draft again against the usage, credits, coupons and tax as they are now (drafts are
   * also refreshed in the background; this forces it, after late events for instance). A one-off
   * draft keeps its lines as written: its customer details (unless overridden), its tax (by the
   * customer's tax status) and its totals are computed again. Refused while a payment of it is in
   * progress, or once it is merged into a consolidated invoice.
   */
  public refresh(
    id: string,
    options?: InvoicesRefreshOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Invoice> {
    const request = new MeteroidRequest("POST", "/api/v2/invoices/{id}/refresh");

    request.setPathParam("id", id);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(this.requestCtx, InvoiceSerializer.parse, requestOptions);
  }

  /**
   * Void an invoice
   *
   * Cancels an issued invoice: nothing more is collected on it, and what it billed is given back
   * as the store voids it (credit it granted lapses).
   */
  public void(
    id: string,
    options?: InvoicesVoidOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Invoice> {
    const request = new MeteroidRequest("POST", "/api/v2/invoices/{id}/void");

    request.setPathParam("id", id);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(this.requestCtx, InvoiceSerializer.parse, requestOptions);
  }

  /**
   * Download an invoice's e-invoice
   *
   * The structured e-invoice (EN 16931 XML) issued with it; for Factur-X, the same XML is in the
   * PDF. `404` when e-invoicing is off or the invoice could not be issued as one: see
   * `einvoicing_status`.
   */
  public downloadXml(
    id: string,
    requestOptions?: RequestOptions
  ): APIPromise<BinaryResponse> {
    const request = new MeteroidRequest("GET", "/api/v2/invoices/{id}/xml");

    request.setPathParam("id", id);
    return request.sendBinary(this.requestCtx, requestOptions);
  }
}
