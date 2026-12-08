// this file is @generated

import { type CreateTopUp, CreateTopUpSerializer } from "../models/createTopUp.js";
import type { LedgerEntry } from "../models/ledgerEntry.js";
import {
  type LedgerEntryList,
  LedgerEntryListSerializer,
} from "../models/ledgerEntryList.js";
import { type TopUp, TopUpSerializer } from "../models/topUp.js";
import { CreditsGrants } from "./creditsGrants.js";
import { CreditsWallets } from "./creditsWallets.js";
import type { APIPromise } from "../apiPromise.js";
import { PagePromise } from "../pagination.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `listLedger`. */
export interface CreditsListLedgerOptions {
  /** The ledger of this currency (ISO 4217); the customer's by default. */
  currency?: string | undefined;
  /** The ledger of this credit unit (its code) instead; excludes `currency`. */
  creditUnit?: string | undefined;
  /** How many items, 1 to 100; 20 by default. */
  limit?: number | undefined;
  /** The `next_cursor` of the previous page; omit it for the first page. Send it back as is, with the same filters and `order`: pages never repeat or skip an item as the list changes. A cursor from another list is refused (`422 validation_failed`, `invalid` at `after`). */
  after?: string | undefined;
}

/** The query and header parameters of `createTopUp`. */
export interface CreditsCreateTopUpOptions {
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
 * The credits operations, reached through the client's `credits`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class Credits {
  private _grants?: CreditsGrants;
  private _wallets?: CreditsWallets;
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /** The grants operations. */
  public get grants(): CreditsGrants {
    this._grants ??= new CreditsGrants(this.requestCtx);
    return this._grants;
  }

  /** The wallets operations. */
  public get wallets(): CreditsWallets {
    this._wallets ??= new CreditsWallets(this.requestCtx);
    return this._wallets;
  }

  /**
   * List a customer's credit ledger
   *
   * Every movement of the customer's credit in one currency or credit unit, newest first (by when
   * it took effect, then when it was recorded), with the credit on account after it. Paged by
   * cursor: a movement recorded meanwhile with an earlier date shows on the page its date puts it
   * on, and no page skips or repeats one.
   *
   * Await it for the first page: the response body, its properties read on the page, with
   * `items`, `hasNextPage()`, `getNextPage()` and `iterPages()`. Or iterate it with `for await`
   * over every item of every page, fetched on demand.
   */
  public listLedger(
    idOrExternalId: string,
    options?: CreditsListLedgerOptions,
    requestOptions?: RequestOptions
  ): PagePromise<LedgerEntryList, LedgerEntry> {
    return new PagePromise<LedgerEntryList, LedgerEntry>(
      {
        style: "cursor",
        items: (page) => page.data,
        hasMore: (page) => page.hasMore,
        nextCursor: (page) => page.nextCursor,
        fetch: (cursor) =>
          this.#listLedger(
            idOrExternalId,
            cursor === undefined ? options : { ...options, after: cursor },
            requestOptions
          ),
      },
      options?.after
    );
  }

  #listLedger(
    idOrExternalId: string,
    options?: CreditsListLedgerOptions,
    requestOptions?: RequestOptions
  ): APIPromise<LedgerEntryList> {
    const request = new MeteroidRequest(
      "GET",
      "/api/v2/customers/{id_or_external_id}/credit-ledger"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setQueryParam("currency", options?.currency);
    request.setQueryParam("credit_unit", options?.creditUnit);
    request.setQueryParam("limit", options?.limit);
    request.setQueryParam("after", options?.after);
    return request.send(this.requestCtx, LedgerEntryListSerializer.parse, requestOptions);
  }

  /**
   * Top up a wallet
   *
   * Sells credit: `charge` bills a saved payment method now (or answers a `checkout_url` without
   * one), `send_invoice` grants it once the invoice is paid. Credit pays usage from when it takes
   * effect: usage of a period that ended before it, back-billed later, stays due (back-billed fixed
   * fees are paid). An `Idempotency-Key` is required. A credit unit is sold once it has a `product`
   * (`PATCH /api/v2/credit-units/{id_or_code}`).
   */
  public createTopUp(
    idOrExternalId: string,
    createTopUp: CreateTopUp,
    options: CreditsCreateTopUpOptions,
    requestOptions?: RequestOptions
  ): APIPromise<TopUp> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/customers/{id_or_external_id}/top-ups"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setHeaderParam("Idempotency-Key", options.idempotencyKey);
    request.setBody(CreateTopUpSerializer.serialize(createTopUp));
    return request.send(this.requestCtx, TopUpSerializer.parse, requestOptions);
  }
}
