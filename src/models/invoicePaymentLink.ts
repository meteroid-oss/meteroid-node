// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** A link to an invoice's hosted payment page. */
export interface InvoicePaymentLink {
  /**
   * The page the customer pays the invoice on, by the means its invoicing entity's providers
   * offer. It carries a token: whoever holds it reads and pays this invoice, so send it to the
   * customer only. It works until 30 days past the due date (120 days past the issue at most,
   * 10 days from now at least); asked again meanwhile, the same link may be given.
   */
  url: string;
}

/** Converts `InvoicePaymentLink` values from (`parse`) and to (`serialize`) their JSON form. */
export const InvoicePaymentLinkSerializer = {
  parse(json: any, path = "$"): InvoicePaymentLink {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["url"]),
      url: decodeString(json["url"], path, "url"),
    };
  },

  serialize(value: InvoicePaymentLink): any {
    return {
      ...extraProperties(value, ["url"]),
      url: value.url,
    };
  },
};
