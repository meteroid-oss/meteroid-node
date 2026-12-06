// this file is @generated
import { extraProperties } from "../json.js";
import { decodeBoolean, decodeInteger, decodeObject, decodeString } from "../decode.js";
/** How the subscription it converts to is invoiced. */
export interface QuoteInvoicingInput {
  /** True when left out. */
  autoFinalize?: boolean | null | undefined;
  /** True when left out. */
  chargeAutomatically?: boolean | null | undefined;
  memo?: string | null | undefined;
  /** 0 to 365; the plan's when left out (due on receipt when it sells credit). */
  netTerms?: number | null | undefined;
  /**
   * The customer's purchase order number, printed on its subscription's invoices (advanced
   * quoting); its signer may also give it when signing.
   */
  purchaseOrder?: string | null | undefined;
}

/** Converts `QuoteInvoicingInput` values from (`parse`) and to (`serialize`) their JSON form. */
export const QuoteInvoicingInputSerializer = {
  parse(json: any, path = "$"): QuoteInvoicingInput {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "auto_finalize",
        "charge_automatically",
        "memo",
        "net_terms",
        "purchase_order",
      ]),
      autoFinalize:
        json["auto_finalize"] != null
          ? decodeBoolean(json["auto_finalize"], path, "auto_finalize")
          : json["auto_finalize"],
      chargeAutomatically:
        json["charge_automatically"] != null
          ? decodeBoolean(json["charge_automatically"], path, "charge_automatically")
          : json["charge_automatically"],
      memo:
        json["memo"] != null ? decodeString(json["memo"], path, "memo") : json["memo"],
      netTerms:
        json["net_terms"] != null
          ? decodeInteger(json["net_terms"], path, "net_terms")
          : json["net_terms"],
      purchaseOrder:
        json["purchase_order"] != null
          ? decodeString(json["purchase_order"], path, "purchase_order")
          : json["purchase_order"],
    };
  },

  serialize(value: QuoteInvoicingInput): any {
    return {
      ...extraProperties(value, [
        "autoFinalize",
        "chargeAutomatically",
        "memo",
        "netTerms",
        "purchaseOrder",
      ]),
      auto_finalize: value.autoFinalize,
      charge_automatically: value.chargeAutomatically,
      memo: value.memo,
      net_terms: value.netTerms,
      purchase_order: value.purchaseOrder,
    };
  },
};
