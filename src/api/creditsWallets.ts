// this file is @generated

import { type UpdateWallet, UpdateWalletSerializer } from "../models/updateWallet.js";
import { type Wallet, WalletSerializer } from "../models/wallet.js";
import { type WalletCheck, WalletCheckSerializer } from "../models/walletCheck.js";
import { type WalletList, WalletListSerializer } from "../models/walletList.js";
import type { APIPromise } from "../apiPromise.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `check`. */
export interface CreditsWalletsCheckOptions {
  /** An ISO 4217 currency; the customer's own when neither it nor `credit_unit` is sent. */
  currency?: string | undefined;
  /** Checks the wallet of this credit unit (its code) instead of a currency. */
  creditUnit?: string | undefined;
  /**
   * Checks only the credit that can pay for this product (code or id): credit not restricted
   * to products, and credit restricted to it.
   */
  product?: string | undefined;
  /**
   * Checks only the credit this subscription (id or external id) can spend, net of its own
   * usage no credit pays: `allowed` is then the decision the access gate makes for that
   * subscription's usage.
   */
  subscription?: string | undefined;
}

/**
 * The credits wallets operations, reached through the client's `credits.wallets`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class CreditsWallets {
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /**
   * List a customer's wallets
   *
   * The customer's credit per currency and credit unit: on account, upcoming, its balance after the
   * usage not invoiced yet, with each wallet's alerts and automatic top-up. Credit pays usage from
   * when it takes effect: usage of a period that ended before it, back-billed later, stays due
   * (back-billed fixed fees are paid).
   */
  public list(
    idOrExternalId: string,
    requestOptions?: RequestOptions
  ): APIPromise<WalletList> {
    const request = new MeteroidRequest(
      "GET",
      "/api/v2/customers/{id_or_external_id}/wallets"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    return request.send(this.requestCtx, WalletListSerializer.parse, requestOptions);
  }

  /**
   * Check a customer's wallet
   *
   * Plan feature.
   *
   * Whether the customer's prepaid credit still covers them, net of uninvoiced usage. Refuses
   * only when usage stops at zero credit; otherwise `exhausted` flags an empty balance. Pass
   * `subscription` if the customer has several: credit is per subscription. Lags usage by up to
   * a minute (seconds near zero) and is cached a second: gate access with it, never bill from it.
   */
  public check(
    idOrExternalId: string,
    options?: CreditsWalletsCheckOptions,
    requestOptions?: RequestOptions
  ): APIPromise<WalletCheck> {
    const request = new MeteroidRequest(
      "GET",
      "/api/v2/customers/{id_or_external_id}/wallets/check"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setQueryParam("currency", options?.currency);
    request.setQueryParam("credit_unit", options?.creditUnit);
    request.setQueryParam("product", options?.product);
    request.setQueryParam("subscription", options?.subscription);
    return request.send(this.requestCtx, WalletCheckSerializer.parse, requestOptions);
  }

  /**
   * Get a customer's wallet
   *
   * The customer's credit in one currency or credit unit, as its wallets list it. The customer's
   * own currency always has one, even empty; another currency or credit unit has one once credit
   * was granted, bought or configured in it.
   */
  public retrieve(
    idOrExternalId: string,
    wallet: string,
    requestOptions?: RequestOptions
  ): APIPromise<Wallet> {
    const request = new MeteroidRequest(
      "GET",
      "/api/v2/customers/{id_or_external_id}/wallets/{wallet}"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setPathParam("wallet", wallet);
    return request.send(this.requestCtx, WalletSerializer.parse, requestOptions);
  }

  /**
   * Configure a wallet
   *
   * A merge patch of the settings of the customer's wallet in a currency or a credit unit: whether
   * usage stops once its credit is used up, the balances alerting, its automatic top-up and agreed
   * price per credit. Opens the wallet when it does not exist yet.
   */
  public update(
    idOrExternalId: string,
    wallet: string,
    updateWallet: UpdateWallet,
    requestOptions?: RequestOptions
  ): APIPromise<Wallet> {
    const request = new MeteroidRequest(
      "PATCH",
      "/api/v2/customers/{id_or_external_id}/wallets/{wallet}"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setPathParam("wallet", wallet);
    request.setBody(UpdateWalletSerializer.serialize(updateWallet));
    return request.send(this.requestCtx, WalletSerializer.parse, requestOptions);
  }
}
