// this file is @generated
import { extraProperties } from "../json.js";
import { decodeBoolean, decodeInteger, decodeObject, decodeString } from "../decode.js";
/** How the subscription is invoiced from now on: a field left out is unchanged. */
export interface InvoicingPatch {
  /** Invoices are finalized and sent without a review. */
  autoFinalize?: boolean | null | undefined;
  /**
   * Invoices are charged to the customer's payment method; true needs a payment provider on
   * the invoicing entity.
   */
  chargeAutomatically?: boolean | null | undefined;
  /** Printed on every invoice; `null` clears it. */
  memo?: string | null | undefined;
  /** Days an invoice is due after it is issued. */
  netTerms?: number | null | undefined;
  /** The customer's purchase order number, printed on every invoice; `null` clears it. */
  purchaseOrder?: string | null | undefined;
}

/** Converts `InvoicingPatch` values from (`parse`) and to (`serialize`) their JSON form. */
export const InvoicingPatchSerializer = {
  parse(json: any, path = "$"): InvoicingPatch {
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

  serialize(value: InvoicingPatch): any {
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
