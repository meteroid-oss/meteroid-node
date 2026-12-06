// this file is @generated
import { extraProperties } from "../json.js";
import { decodeBoolean, decodeObject, decodeString } from "../decode.js";
/** Card and direct debit through the invoicing entity's providers. */
export interface OnlinePaymentMethods {
  /** Whether a card pays; as the invoicing entity offers when left out. */
  card?: boolean | null | undefined;
  /** Whether a direct debit pays; as the invoicing entity offers when left out. */
  directDebit?: boolean | null | undefined;
  /** `online`: names this variant of `PaymentMethods`. */
  type: "online";
}

/** Converts `OnlinePaymentMethods` values from (`parse`) and to (`serialize`) their JSON form. */
export const OnlinePaymentMethodsSerializer = {
  parse(json: any, path = "$"): OnlinePaymentMethods {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["card", "direct_debit", "type"]),
      card:
        json["card"] != null ? decodeBoolean(json["card"], path, "card") : json["card"],
      directDebit:
        json["direct_debit"] != null
          ? decodeBoolean(json["direct_debit"], path, "direct_debit")
          : json["direct_debit"],
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "online")
          : "online",
    };
  },

  serialize(value: OnlinePaymentMethods): any {
    return {
      ...extraProperties(value, ["card", "directDebit", "type"]),
      card: value.card,
      direct_debit: value.directDebit,
      type: value.type ?? "online",
    };
  },
};
