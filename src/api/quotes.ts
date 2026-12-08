// this file is @generated

import { type AcceptQuote, AcceptQuoteSerializer } from "../models/acceptQuote.js";
import { type CancelQuote, CancelQuoteSerializer } from "../models/cancelQuote.js";
import { type CreateQuote, CreateQuoteSerializer } from "../models/createQuote.js";
import {
  type DuplicateQuote,
  DuplicateQuoteSerializer,
} from "../models/duplicateQuote.js";
import type { Order } from "../models/order.js";
import { type Quote, QuoteSerializer } from "../models/quote.js";
import { type QuoteList, QuoteListSerializer } from "../models/quoteList.js";
import type { QuoteStatus } from "../models/quoteStatus.js";
import { type SendQuote, SendQuoteSerializer } from "../models/sendQuote.js";
import { type SentQuote, SentQuoteSerializer } from "../models/sentQuote.js";
import type { APIPromise } from "../apiPromise.js";
import { PagePromise } from "../pagination.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `list`. */
export interface QuotesListOptions {
  /** Only this customer's: its id or its external id. */
  customer?: string | undefined;
  /**
   * Only those in one of these statuses: repeat the parameter for several
   * (`?status=draft&status=pending`).
   */
  status?: QuoteStatus[] | undefined;
  /** How many items, 1 to 100; 20 by default. */
  limit?: number | undefined;
  /** The `next_cursor` of the previous page; omit it for the first page. Send it back as is, with the same filters and `order`: pages never repeat or skip an item as the list changes. A cursor from another list is refused (`422 validation_failed`, `invalid` at `after`). */
  after?: string | undefined;
  /** `desc`, newest first (the default), or `asc`, oldest first. */
  order?: Order | undefined;
}

/** The query and header parameters of `create`. */
export interface QuotesCreateOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey?: string | undefined;
}

/** The query and header parameters of `accept`. */
export interface QuotesAcceptOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey?: string | undefined;
}

/** The query and header parameters of `cancel`. */
export interface QuotesCancelOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey?: string | undefined;
}

/** The query and header parameters of `convert`. */
export interface QuotesConvertOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey?: string | undefined;
}

/** The query and header parameters of `duplicate`. */
export interface QuotesDuplicateOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey?: string | undefined;
}

/** The query and header parameters of `send`. */
export interface QuotesSendOptions {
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
 * The quotes operations, reached through the client's `quotes`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class Quotes {
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /**
   * List quotes
   *
   * The tenant's quotes, newest first unless `order=asc`, without what is read on a single one
   * (charges, add-ons, coupons, minimum, schedule, term, signatures, totals).
   *
   * Await it for the first page: the response body, its properties read on the page, with
   * `items`, `hasNextPage()`, `getNextPage()` and `iterPages()`. Or iterate it with `for await`
   * over every item of every page, fetched on demand.
   */
  public list(
    options?: QuotesListOptions,
    requestOptions?: RequestOptions
  ): PagePromise<QuoteList, Quote> {
    return new PagePromise<QuoteList, Quote>(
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
    options?: QuotesListOptions,
    requestOptions?: RequestOptions
  ): APIPromise<QuoteList> {
    const request = new MeteroidRequest("GET", "/api/v2/quotes");

    request.setQueryParam("customer", options?.customer);
    request.setExplodedQueryParam("status", options?.status);
    request.setQueryParam("limit", options?.limit);
    request.setQueryParam("after", options?.after);
    request.setQueryParam("order", options?.order);
    return request.send(this.requestCtx, QuoteListSerializer.parse, requestOptions);
  }

  /**
   * Create a quote
   *
   * A draft quote for the customer (its id or its external id) on a published version of a plan
   * (by code or id), named as `POST /subscriptions` names a purchase: its option, seat counts,
   * levels, price overrides, own charges, add-ons and coupons, and its price schedule (`phases`)
   * and contract `term` (Enterprise). A quote is in its plan's currency; of a plan that bills
   * nothing, in its customer's currency, else the tenant's.
   */
  public create(
    createQuote: CreateQuote,
    options?: QuotesCreateOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Quote> {
    const request = new MeteroidRequest("POST", "/api/v2/quotes");

    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    request.setBody(CreateQuoteSerializer.serialize(createQuote));
    return request.send(this.requestCtx, QuoteSerializer.parse, requestOptions);
  }

  /**
   * Get a quote
   *
   * Whole: its charges as plans render theirs, add-ons, coupons, minimum, price schedule and
   * term, signers and signatures, totals, and the subscription it converted to or why its
   * conversion failed.
   */
  public retrieve(id: string, requestOptions?: RequestOptions): APIPromise<Quote> {
    const request = new MeteroidRequest("GET", "/api/v2/quotes/{id}");

    request.setPathParam("id", id);
    return request.send(this.requestCtx, QuoteSerializer.parse, requestOptions);
  }

  /**
   * Replace a quote
   *
   * A draft, or a pending quote nobody signed, written whole again as on create: what the body
   * leaves out is cleared, but `payment_methods` (kept unless sent, `null` clears them). Its number
   * is kept unless one is sent. What the API does not write is kept: the document's presentation
   * set in the dashboard (template, cover, attachments, display options, consent text), the
   * descriptions, order, discounts and usage examples of the charges still quoted, the charges
   * whose product its conversion makes, the invoice threshold and the resource. A pending quote is
   * checked as when it was sent (its payment schedule and volume agreement as sent), and with
   * advanced quoting records a revision.
   */
  public update(
    id: string,
    createQuote: CreateQuote,
    requestOptions?: RequestOptions
  ): APIPromise<Quote> {
    const request = new MeteroidRequest("PUT", "/api/v2/quotes/{id}");

    request.setPathParam("id", id);
    request.setBody(CreateQuoteSerializer.serialize(createQuote));
    return request.send(this.requestCtx, QuoteSerializer.parse, requestOptions);
  }

  /**
   * Accept a quote
   *
   * Records that a pending quote was accepted for the customer outside the portal (signed on
   * paper, in another signing tool): a signature in the name of `name`, the signatures still
   * missing (other recipients, countersigners) no longer awaited. Who recorded it is kept with the
   * quote's evidence. A quote created with `create_subscription_on_acceptance` then converts on
   * its own; another converts with `POST /api/v2/quotes/{id}/convert`.
   */
  public accept(
    id: string,
    acceptQuote: AcceptQuote,
    options?: QuotesAcceptOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Quote> {
    const request = new MeteroidRequest("POST", "/api/v2/quotes/{id}/accept");

    request.setPathParam("id", id);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    request.setBody(AcceptQuoteSerializer.serialize(acceptQuote));
    return request.send(this.requestCtx, QuoteSerializer.parse, requestOptions);
  }

  /**
   * Cancel a quote
   *
   * A draft or pending quote withdrawn: it can no longer be signed. The reason is sent with its
   * `quote.cancelled` event.
   */
  public cancel(
    id: string,
    cancelQuote: CancelQuote,
    options?: QuotesCancelOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Quote> {
    const request = new MeteroidRequest("POST", "/api/v2/quotes/{id}/cancel");

    request.setPathParam("id", id);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    request.setBody(CancelQuoteSerializer.serialize(cancelQuote));
    return request.send(this.requestCtx, QuoteSerializer.parse, requestOptions);
  }

  /**
   * Convert a quote
   *
   * Creates the subscription an accepted quote sells, as it was accepted; the quote then names it
   * in `subscription`. A quote converts once: one created with `create_subscription_on_acceptance`
   * converts on its own on acceptance.
   */
  public convert(
    id: string,
    options?: QuotesConvertOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Quote> {
    const request = new MeteroidRequest("POST", "/api/v2/quotes/{id}/convert");

    request.setPathParam("id", id);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(this.requestCtx, QuoteSerializer.parse, requestOptions);
  }

  /**
   * Duplicate a quote
   *
   * A new draft selling what the quote sells, and how (its lines, schedule, term, signers and
   * texts), without its number, signatures, sending or conversion; for another `customer` when
   * one is named, its recipients then left out.
   */
  public duplicate(
    id: string,
    duplicateQuote: DuplicateQuote,
    options?: QuotesDuplicateOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Quote> {
    const request = new MeteroidRequest("POST", "/api/v2/quotes/{id}/duplicate");

    request.setPathParam("id", id);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    request.setBody(DuplicateQuoteSerializer.serialize(duplicateQuote));
    return request.send(this.requestCtx, QuoteSerializer.parse, requestOptions);
  }

  /**
   * Send a quote
   *
   * Publishes a draft (checked as it will convert, and approved when an approval rule asks it)
   * and emails each recipient and manual countersigner their signing link, or only `recipient`.
   * Answers the quote and the signing link of each signer emailed.
   */
  public send(
    id: string,
    sendQuote: SendQuote,
    options?: QuotesSendOptions,
    requestOptions?: RequestOptions
  ): APIPromise<SentQuote> {
    const request = new MeteroidRequest("POST", "/api/v2/quotes/{id}/send");

    request.setPathParam("id", id);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    request.setBody(SendQuoteSerializer.serialize(sendQuote));
    return request.send(this.requestCtx, SentQuoteSerializer.parse, requestOptions);
  }
}
