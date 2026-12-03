// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** Usage beyond the credit is invoiced. */
export interface CreditExhaustedRuleInvoice {
  type: "invoice";
}

/** Converts `CreditExhaustedRuleInvoice` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreditExhaustedRuleInvoiceSerializer = {
  parse(json: any, path = "$"): CreditExhaustedRuleInvoice {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["type"]),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "invoice")
          : "invoice",
    };
  },

  serialize(value: CreditExhaustedRuleInvoice): any {
    return {
      ...extraProperties(value, ["type"]),
      type: value.type ?? "invoice",
    };
  },
};
