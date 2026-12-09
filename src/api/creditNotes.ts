// this file is @generated

import { type CreditNote, CreditNoteSerializer } from "../models/creditNote.js";
import {
  type CreditNoteList,
  CreditNoteListSerializer,
} from "../models/creditNoteList.js";
import type { CreditNoteStatus } from "../models/creditNoteStatus.js";
import {
  type IssueCreditNote,
  IssueCreditNoteSerializer,
} from "../models/issueCreditNote.js";
import type { Order } from "../models/order.js";
import {
  type UpdateCreditNote,
  UpdateCreditNoteSerializer,
} from "../models/updateCreditNote.js";
import type { APIPromise } from "../apiPromise.js";
import { PagePromise } from "../pagination.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";
import type { BinaryResponse } from "../streaming.js";

/** The query and header parameters of `list`. */
export interface CreditNotesListOptions {
  /** Only this customer's: its id or external id. */
  customer?: string | undefined;
  /** Only those crediting this invoice, by id. */
  invoice?: string | undefined;
  /** Only this subscription's, by id or external id. */
  subscription?: string | undefined;
  /**
   * Only those in one of these statuses: repeat the parameter for several
   * (`?status=draft&status=finalized`).
   */
  status?: CreditNoteStatus[] | undefined;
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
export interface CreditNotesCreateOptions {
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
export interface CreditNotesFinalizeOptions {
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
export interface CreditNotesVoidOptions {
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
 * The credit notes operations, reached through the client's `creditNotes`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class CreditNotes {
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /**
   * List credit notes
   *
   * The tenant's credit notes, newest first unless `order=asc`, paged by cursor, without their
   * lines.
   *
   * Await it for the first page: the response body, its properties read on the page, with
   * `items`, `hasNextPage()`, `getNextPage()` and `iterPages()`. Or iterate it with `for await`
   * over every item of every page, fetched on demand.
   */
  public list(
    options?: CreditNotesListOptions,
    requestOptions?: RequestOptions
  ): PagePromise<CreditNoteList, CreditNote> {
    return new PagePromise<CreditNoteList, CreditNote>(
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
    options?: CreditNotesListOptions,
    requestOptions?: RequestOptions
  ): APIPromise<CreditNoteList> {
    const request = new MeteroidRequest("GET", "/api/v2/credit-notes");

    request.setQueryParam("customer", options?.customer);
    request.setQueryParam("invoice", options?.invoice);
    request.setQueryParam("subscription", options?.subscription);
    request.setExplodedQueryParam("status", options?.status);
    request.setQueryParam("created_after", options?.createdAfter);
    request.setQueryParam("created_before", options?.createdBefore);
    request.setQueryParam("limit", options?.limit);
    request.setQueryParam("after", options?.after);
    request.setQueryParam("order", options?.order);
    return request.send(this.requestCtx, CreditNoteListSerializer.parse, requestOptions);
  }

  /**
   * Issue a credit note
   *
   * Credits a finalized invoice, by line (`lines`, each by its id on the invoice) or in full, as
   * the dashboard does: the credit goes back as `type` says (to the customer's
   * balance, refunded, or the invoice's debt cancelled), its tax reversed as it was charged.
   * Finalized at once unless `status: draft`. A refund note gives its money back as it is issued
   * when `refund` says how: through the payment provider, or recorded as refunded outside
   * Meteroid; its `refund_status` follows. An `Idempotency-Key` is required: a retry never
   * credits twice.
   */
  public create(
    issueCreditNote: IssueCreditNote,
    options: CreditNotesCreateOptions,
    requestOptions?: RequestOptions
  ): APIPromise<CreditNote> {
    const request = new MeteroidRequest("POST", "/api/v2/credit-notes");

    request.setHeaderParam("Idempotency-Key", options.idempotencyKey);
    request.setBody(IssueCreditNoteSerializer.serialize(issueCreditNote));
    return request.send(this.requestCtx, CreditNoteSerializer.parse, requestOptions);
  }

  /**
   * Get a credit note
   *
   * With its lines, rendered as an invoice's.
   */
  public retrieve(id: string, requestOptions?: RequestOptions): APIPromise<CreditNote> {
    const request = new MeteroidRequest("GET", "/api/v2/credit-notes/{id}");

    request.setPathParam("id", id);
    return request.send(this.requestCtx, CreditNoteSerializer.parse, requestOptions);
  }

  /**
   * Update a credit note
   *
   * A JSON merge patch of its custom properties.
   */
  public update(
    id: string,
    updateCreditNote: UpdateCreditNote,
    requestOptions?: RequestOptions
  ): APIPromise<CreditNote> {
    const request = new MeteroidRequest("PATCH", "/api/v2/credit-notes/{id}");

    request.setPathParam("id", id);
    request.setBody(UpdateCreditNoteSerializer.serialize(updateCreditNote));
    return request.send(this.requestCtx, CreditNoteSerializer.parse, requestOptions);
  }

  /**
   * Finalize a draft credit note
   *
   * Issues it now: numbered and dated, its credit applied as its `type` says (to the customer's
   * balance, refunded, or the invoice's debt cancelled), as the dashboard issues a draft.
   */
  public finalize(
    id: string,
    options?: CreditNotesFinalizeOptions,
    requestOptions?: RequestOptions
  ): APIPromise<CreditNote> {
    const request = new MeteroidRequest("POST", "/api/v2/credit-notes/{id}/finalize");

    request.setPathParam("id", id);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(this.requestCtx, CreditNoteSerializer.parse, requestOptions);
  }

  /**
   * Download a credit note's PDF
   *
   * `404` until it is generated, shortly after the note is finalized: see `files.pdf`.
   */
  public downloadPdf(
    id: string,
    requestOptions?: RequestOptions
  ): APIPromise<BinaryResponse> {
    const request = new MeteroidRequest("GET", "/api/v2/credit-notes/{id}/pdf");

    request.setPathParam("id", id);
    return request.sendBinary(this.requestCtx, requestOptions);
  }

  /**
   * Void a credit note
   *
   * Cancels a finalized credit note: the credit it returned to the customer's balance is taken
   * back and its invoice owes again what the note credited. A `credit_note.voided` webhook follows.
   * Refused for the note of a voided invoice, and for one whose money was refunded or whose
   * cancelled debt was carried to a later invoice.
   */
  public void(
    id: string,
    options?: CreditNotesVoidOptions,
    requestOptions?: RequestOptions
  ): APIPromise<CreditNote> {
    const request = new MeteroidRequest("POST", "/api/v2/credit-notes/{id}/void");

    request.setPathParam("id", id);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(this.requestCtx, CreditNoteSerializer.parse, requestOptions);
  }

  /**
   * Download a credit note's e-invoice
   *
   * The structured e-invoice (EN 16931 XML) issued with it. `404` when it was not issued as one.
   */
  public downloadXml(
    id: string,
    requestOptions?: RequestOptions
  ): APIPromise<BinaryResponse> {
    const request = new MeteroidRequest("GET", "/api/v2/credit-notes/{id}/xml");

    request.setPathParam("id", id);
    return request.sendBinary(this.requestCtx, requestOptions);
  }
}
