// this file is @generated
import { extraProperties } from "../json.js";
import { decodeDateTime, decodeObject, decodePath } from "../decode.js";
import {
  type CustomerCreditGrant,
  CustomerCreditGrantSerializer,
} from "./customerCreditGrant.js";
import { type CustomerRef, CustomerRefSerializer } from "./customerRef.js";
import { type Wallet, WalletSerializer } from "./wallet.js";
/**
 * A grant not in effect yet was dated again, as the trial its offer counts from moved; no credit
 * moved.
 */
export interface CreditGrantUpdatedEventData {
  /** The grant, as `GET /customers/{id_or_external_id}/credit-grants/{id}` reads it. */
  creditGrant: CustomerCreditGrant;
  customer: CustomerRef;
  /** When its credit becomes usable, as dated again. */
  effectiveAt: Date;
  /** When its credit expires, as dated again; absent when it never does. */
  expiresAt?: Date | undefined;
  /** The wallet, as `GET /customers/{id}/wallets/{wallet}` reads it. */
  wallet: Wallet;
}

/** Converts `CreditGrantUpdatedEventData` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreditGrantUpdatedEventDataSerializer = {
  parse(json: any, path = "$"): CreditGrantUpdatedEventData {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "credit_grant",
        "customer",
        "effective_at",
        "expires_at",
        "wallet",
      ]),
      creditGrant: CustomerCreditGrantSerializer.parse(
        json["credit_grant"],
        decodePath(path, "credit_grant")
      ),
      customer: CustomerRefSerializer.parse(
        json["customer"],
        decodePath(path, "customer")
      ),
      effectiveAt: decodeDateTime(json["effective_at"], path, "effective_at"),
      expiresAt:
        json["expires_at"] != null
          ? decodeDateTime(json["expires_at"], path, "expires_at")
          : undefined,
      wallet: WalletSerializer.parse(json["wallet"], decodePath(path, "wallet")),
    };
  },

  serialize(value: CreditGrantUpdatedEventData): any {
    return {
      ...extraProperties(value, [
        "creditGrant",
        "customer",
        "effectiveAt",
        "expiresAt",
        "wallet",
      ]),
      credit_grant: CustomerCreditGrantSerializer.serialize(value.creditGrant),
      customer: CustomerRefSerializer.serialize(value.customer),
      effective_at: value.effectiveAt,
      expires_at: value.expiresAt,
      wallet: WalletSerializer.serialize(value.wallet),
    };
  },
};
