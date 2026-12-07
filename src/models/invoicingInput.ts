// this file is @generated
import { extraProperties } from "../json.js";
import { decodeBoolean, decodeInteger, decodeObject, decodeString } from "../decode.js";
/** How the subscription is invoiced. */
export interface InvoicingInput {
  /** Invoices are finalized and sent without a review; true when left out. */
  autoFinalize?: boolean | null | undefined;
  /**
   * Invoices are charged to the customer's payment method; true when left out: the invoicing
   * entity then needs a payment provider.
   */
  chargeAutomatically?: boolean | null | undefined;
  /** Printed on every invoice. */
  memo?: string | null | undefined;
  /**
   * Days an invoice is due after it is issued, 0 to 365; the plan's when left out (due on
   * receipt when it sells credit).
   */
  netTerms?: number | null | undefined;
  /** The customer's purchase order number, printed on every invoice. */
  purchaseOrder?: string | null | undefined;
}

/** Converts `InvoicingInput` values from (`parse`) and to (`serialize`) their JSON form. */
export const InvoicingInputSerializer = {
  parse(json: any, path = "$"): InvoicingInput {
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

  serialize(value: InvoicingInput): any {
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
