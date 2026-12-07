// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeDateTime,
  decodeInteger,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type CreditUnitRef, CreditUnitRefSerializer } from "./creditUnitRef.js";
/** Whether a customer may keep consuming what their prepaid credit pays for. */
export interface WalletCheck {
  /**
   * False only once the credit is used up and usage stops at zero, as `allowed` answers an
   * entitlement check. A customer without a wallet does not prepay and is always allowed.
   */
  allowed: boolean;
  /** When `balance` was computed. */
  asOf: Date;
  /**
   * Credit on account net of the usage not invoiced yet that it will pay, in minor units of
   * `currency` or `credit_unit`; with `product` or `subscription`, only the credit that can
   * pay it.
   */
  balance: number;
  /** The credit unit checked; absent for a currency. */
  creditUnit?: CreditUnitRef | undefined;
  /** Decimal places of `credit_unit`: `balance` is in integers of 10^-precision credit. */
  creditUnitPrecision?: number | undefined;
  /** Absent when a credit unit was checked. */
  currency?: string | undefined;
  /** Usage is refused as soon as the credit is used up. */
  deniesAtZero: boolean;
  /** The credit is used up, whether or not usage stops: warn without refusing. */
  exhausted: boolean;
  /** Age of `balance`, in milliseconds. */
  lagMs: number;
  /**
   * With `subscription` only: the part of `balance` that belongs to no subscription, which the
   * customer's other subscriptions can spend too.
   */
  sharedBalance?: number | undefined;
}

/** Converts `WalletCheck` values from (`parse`) and to (`serialize`) their JSON form. */
export const WalletCheckSerializer = {
  parse(json: any, path = "$"): WalletCheck {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "allowed",
        "as_of",
        "balance",
        "credit_unit",
        "credit_unit_precision",
        "currency",
        "denies_at_zero",
        "exhausted",
        "lag_ms",
        "shared_balance",
      ]),
      allowed: decodeBoolean(json["allowed"], path, "allowed"),
      asOf: decodeDateTime(json["as_of"], path, "as_of"),
      balance: decodeInteger(json["balance"], path, "balance"),
      creditUnit:
        json["credit_unit"] != null
          ? CreditUnitRefSerializer.parse(
              json["credit_unit"],
              decodePath(path, "credit_unit")
            )
          : undefined,
      creditUnitPrecision:
        json["credit_unit_precision"] != null
          ? decodeInteger(json["credit_unit_precision"], path, "credit_unit_precision")
          : undefined,
      currency:
        json["currency"] != null
          ? decodeString(json["currency"], path, "currency")
          : undefined,
      deniesAtZero: decodeBoolean(json["denies_at_zero"], path, "denies_at_zero"),
      exhausted: decodeBoolean(json["exhausted"], path, "exhausted"),
      lagMs: decodeInteger(json["lag_ms"], path, "lag_ms"),
      sharedBalance:
        json["shared_balance"] != null
          ? decodeInteger(json["shared_balance"], path, "shared_balance")
          : undefined,
    };
  },

  serialize(value: WalletCheck): any {
    return {
      ...extraProperties(value, [
        "allowed",
        "asOf",
        "balance",
        "creditUnit",
        "creditUnitPrecision",
        "currency",
        "deniesAtZero",
        "exhausted",
        "lagMs",
        "sharedBalance",
      ]),
      allowed: value.allowed,
      as_of: value.asOf,
      balance: value.balance,
      credit_unit:
        value.creditUnit != null
          ? CreditUnitRefSerializer.serialize(value.creditUnit)
          : undefined,
      credit_unit_precision: value.creditUnitPrecision,
      currency: value.currency,
      denies_at_zero: value.deniesAtZero,
      exhausted: value.exhausted,
      lag_ms: value.lagMs,
      shared_balance: value.sharedBalance,
    };
  },
};
