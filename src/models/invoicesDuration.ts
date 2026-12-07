// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodeString } from "../decode.js";
/** A subscription's first invoices: how coupons made before durations in months last. Read only. */
export interface InvoicesDuration {
  /** How many invoices it discounts. */
  invoices: number;
  /** `invoices`: names this variant of `Duration`. */
  type: "invoices";
}

/** Converts `InvoicesDuration` values from (`parse`) and to (`serialize`) their JSON form. */
export const InvoicesDurationSerializer = {
  parse(json: any, path = "$"): InvoicesDuration {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["invoices", "type"]),
      invoices: decodeInteger(json["invoices"], path, "invoices"),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "invoices")
          : "invoices",
    };
  },

  serialize(value: InvoicesDuration): any {
    return {
      ...extraProperties(value, ["invoices", "type"]),
      invoices: value.invoices,
      type: value.type ?? "invoices",
    };
  },
};
