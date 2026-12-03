// this file is @generated
import { decodeObject } from "../decode.js";
import { type CreditCaps, CreditCapsSerializer } from "./creditCaps.js";
import {
  type CreditExhaustedRuleInvoice,
  CreditExhaustedRuleInvoiceSerializer,
} from "./creditExhaustedRuleInvoice.js";
import {
  type CreditExhaustedRulePause,
  CreditExhaustedRulePauseSerializer,
} from "./creditExhaustedRulePause.js";

export interface CreditExhaustedRuleInvoiceUpTo extends CreditCaps {
  type: "invoice_up_to";
}

/**
 * What usage does once the credit it draws on runs out, for every denomination (currency or
 * credit unit) the plan charges usage in. A customer's wallet can override it.
 */
export type CreditExhaustedRule =
  | (CreditExhaustedRuleInvoice & { type: "invoice" })
  | (CreditExhaustedRulePause & { type: "pause" })
  | CreditExhaustedRuleInvoiceUpTo;

/** Converts `CreditExhaustedRule` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreditExhaustedRuleSerializer = {
  parse(json: any, path = "$"): CreditExhaustedRule {
    decodeObject(json, path);
    switch (json["type"]) {
      case "invoice":
        return {
          ...CreditExhaustedRuleInvoiceSerializer.parse(json, path),
          type: "invoice",
        };
      case "pause":
        return {
          ...CreditExhaustedRulePauseSerializer.parse(json, path),
          type: "pause",
        };
      case "invoice_up_to":
        return {
          ...CreditCapsSerializer.parse(json, path),
          type: "invoice_up_to",
        };
      default:
        // A variant added to the API after this SDK was generated, kept as received.
        return json;
    }
  },

  serialize(value: CreditExhaustedRule): any {
    switch (value.type) {
      case "invoice":
        return {
          ...CreditExhaustedRuleInvoiceSerializer.serialize(value),
          type: "invoice",
        };
      case "pause":
        return {
          ...CreditExhaustedRulePauseSerializer.serialize(value),
          type: "pause",
        };
      case "invoice_up_to":
        return {
          ...CreditCapsSerializer.serialize(value),
          type: "invoice_up_to",
        };
      default:
        return value;
    }
  },
};
