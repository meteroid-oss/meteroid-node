// this file is @generated
import { extraProperties } from "../json.js";
import { decodeBoolean, decodeObject, decodePath, decodeString } from "../decode.js";
import { type Cadence, CadenceSerializer } from "./cadence.js";
import { type CreditsLocked, CreditsLockedSerializer } from "./creditsLocked.js";
import { type Expiry, ExpirySerializer } from "./expiry.js";
/** What the owner's credit charges of one kind grant of the unit. */
export interface GrantedCreditAmount {
  /** Credits, the charges' sum; absent when it varies. */
  amount?: string | null | undefined;
  /**
   * How often they are granted, as every price granting them bills; absent for those granted
   * once, or when the prices differ (`cadence_varies`).
   */
  cadence?: Cadence | null | undefined;
  cadenceVaries: boolean;
  /**
   * When they expire, as every price granting them says; absent when they never expire, or
   * when the prices differ (`expiry_varies`).
   */
  expiresAfter?: Expiry | null | undefined;
  expiryVaries: boolean;
  /**
   * Why the dashboard does not edit them from the grant; absent, it does. Through the API,
   * edit the charge.
   */
  locked?: CreditsLocked | null | undefined;
  /** A price of the charges is not zero: a credit pack, rather than included credits. */
  paid: boolean;
  /** The credits differ between the charge's prices: no single amount. */
  varies: boolean;
}

/** Converts `GrantedCreditAmount` values from (`parse`) and to (`serialize`) their JSON form. */
export const GrantedCreditAmountSerializer = {
  parse(json: any, path = "$"): GrantedCreditAmount {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "amount",
        "cadence",
        "cadence_varies",
        "expires_after",
        "expiry_varies",
        "locked",
        "paid",
        "varies",
      ]),
      amount:
        json["amount"] != null
          ? decodeString(json["amount"], path, "amount")
          : json["amount"],
      cadence:
        json["cadence"] != null
          ? CadenceSerializer.parse(json["cadence"], decodePath(path, "cadence"))
          : json["cadence"],
      cadenceVaries: decodeBoolean(json["cadence_varies"], path, "cadence_varies"),
      expiresAfter:
        json["expires_after"] != null
          ? ExpirySerializer.parse(
              json["expires_after"],
              decodePath(path, "expires_after")
            )
          : json["expires_after"],
      expiryVaries: decodeBoolean(json["expiry_varies"], path, "expiry_varies"),
      locked:
        json["locked"] != null
          ? CreditsLockedSerializer.parse(json["locked"], decodePath(path, "locked"))
          : json["locked"],
      paid: decodeBoolean(json["paid"], path, "paid"),
      varies: decodeBoolean(json["varies"], path, "varies"),
    };
  },

  serialize(value: GrantedCreditAmount): any {
    return {
      ...extraProperties(value, [
        "amount",
        "cadence",
        "cadenceVaries",
        "expiresAfter",
        "expiryVaries",
        "locked",
        "paid",
        "varies",
      ]),
      amount: value.amount,
      cadence:
        value.cadence != null
          ? CadenceSerializer.serialize(value.cadence)
          : value.cadence,
      cadence_varies: value.cadenceVaries,
      expires_after:
        value.expiresAfter != null
          ? ExpirySerializer.serialize(value.expiresAfter)
          : value.expiresAfter,
      expiry_varies: value.expiryVaries,
      locked:
        value.locked != null
          ? CreditsLockedSerializer.serialize(value.locked)
          : value.locked,
      paid: value.paid,
      varies: value.varies,
    };
  },
};
