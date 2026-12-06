// this file is @generated
import { extraProperties } from "../json.js";
import { decodeBoolean, decodeInteger, decodeObject, decodeString } from "../decode.js";
/** The invoicing terms of the subscription the checkout creates. */
export interface CheckoutInvoicing {
  /** Invoices are finalized and sent without a review. */
  autoFinalize: boolean;
  /** Invoices are charged to the customer's payment method. */
  chargeAutomatically: boolean;
  /** Printed on every invoice. */
  memo?: string | undefined;
  /** The plan's when absent. */
  netTerms?: number | undefined;
  /** The customer's purchase order number, printed on every invoice. */
  purchaseOrder?: string | undefined;
}

/** Converts `CheckoutInvoicing` values from (`parse`) and to (`serialize`) their JSON form. */
export const CheckoutInvoicingSerializer = {
  parse(json: any, path = "$"): CheckoutInvoicing {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "auto_finalize",
        "charge_automatically",
        "memo",
        "net_terms",
        "purchase_order",
      ]),
      autoFinalize: decodeBoolean(json["auto_finalize"], path, "auto_finalize"),
      chargeAutomatically: decodeBoolean(
        json["charge_automatically"],
        path,
        "charge_automatically"
      ),
      memo: json["memo"] != null ? decodeString(json["memo"], path, "memo") : undefined,
      netTerms:
        json["net_terms"] != null
          ? decodeInteger(json["net_terms"], path, "net_terms")
          : undefined,
      purchaseOrder:
        json["purchase_order"] != null
          ? decodeString(json["purchase_order"], path, "purchase_order")
          : undefined,
    };
  },

  serialize(value: CheckoutInvoicing): any {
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
