// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";

export interface DuplicateQuote {
  /**
   * The new draft's customer (its id or its external id); the quote's when left out. Another
   * customer's draft has no recipients.
   */
  customer?: string | null | undefined;
}

/** Converts `DuplicateQuote` values from (`parse`) and to (`serialize`) their JSON form. */
export const DuplicateQuoteSerializer = {
  parse(json: any, path = "$"): DuplicateQuote {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["customer"]),
      customer:
        json["customer"] != null
          ? decodeString(json["customer"], path, "customer")
          : json["customer"],
    };
  },

  serialize(value: DuplicateQuote): any {
    return {
      ...extraProperties(value, ["customer"]),
      customer: value.customer,
    };
  },
};
