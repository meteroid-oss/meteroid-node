// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeDateTime,
  decodeInteger,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type TopUpCollection, TopUpCollectionSerializer } from "./topUpCollection.js";
/** Credit sold to the customer, charged or invoiced. It is paid credit that pays any charge. */
export interface CreateTopUp {
  /**
   * Credit bought, positive: minor units of the currency, sold one for one untaxed (the usage
   * it pays is taxed when invoiced); or minor units of `credit_unit`, sold at its price per
   * credit in the customer's currency, taxed under the unit's product.
   */
  amount: number;
  /** How it is paid; `charge` by default. */
  collection?: TopUpCollection | undefined;
  /** A credit unit (its code) to buy credit of, instead of a currency. */
  creditUnit?: string | null | undefined;
  /** The customer's currency when left out; `send_invoice` sells only in it. */
  currency?: string | null | undefined;
  /** The credit bought lapses then; never when left out. */
  expiresAt?: Date | null | undefined;
  /**
   * `charge` only, a payment method id; the customer's default when left out. Without one,
   * the answer carries a `checkout_url` where the customer pays.
   */
  paymentMethod?: string | null | undefined;
  /**
   * With `credit_unit`: this purchase's price of one credit, a decimal string in major units
   * of the customer's currency; the customer's agreed price, else the list price, by default.
   */
  unitPrice?: string | null | undefined;
}

/** Converts `CreateTopUp` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreateTopUpSerializer = {
  parse(json: any, path = "$"): CreateTopUp {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "amount",
        "collection",
        "credit_unit",
        "currency",
        "expires_at",
        "payment_method",
        "unit_price",
      ]),
      amount: decodeInteger(json["amount"], path, "amount"),
      collection:
        json["collection"] != null
          ? TopUpCollectionSerializer.parse(
              json["collection"],
              decodePath(path, "collection")
            )
          : undefined,
      creditUnit:
        json["credit_unit"] != null
          ? decodeString(json["credit_unit"], path, "credit_unit")
          : json["credit_unit"],
      currency:
        json["currency"] != null
          ? decodeString(json["currency"], path, "currency")
          : json["currency"],
      expiresAt:
        json["expires_at"] != null
          ? decodeDateTime(json["expires_at"], path, "expires_at")
          : json["expires_at"],
      paymentMethod:
        json["payment_method"] != null
          ? decodeString(json["payment_method"], path, "payment_method")
          : json["payment_method"],
      unitPrice:
        json["unit_price"] != null
          ? decodeString(json["unit_price"], path, "unit_price")
          : json["unit_price"],
    };
  },

  serialize(value: CreateTopUp): any {
    return {
      ...extraProperties(value, [
        "amount",
        "collection",
        "creditUnit",
        "currency",
        "expiresAt",
        "paymentMethod",
        "unitPrice",
      ]),
      amount: value.amount,
      collection:
        value.collection != null
          ? TopUpCollectionSerializer.serialize(value.collection)
          : undefined,
      credit_unit: value.creditUnit,
      currency: value.currency,
      expires_at: value.expiresAt,
      payment_method: value.paymentMethod,
      unit_price: value.unitPrice,
    };
  },
};
