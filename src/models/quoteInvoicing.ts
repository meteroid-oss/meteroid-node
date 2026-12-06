// this file is @generated
import { extraProperties } from "../json.js";
import { decodeBoolean, decodeInteger, decodeObject, decodeString } from "../decode.js";
/** How the subscription it converts to is invoiced. */
export interface QuoteInvoicing {
  autoFinalize: boolean;
  chargeAutomatically: boolean;
  memo?: string | undefined;
  netTerms: number;
  purchaseOrder?: string | undefined;
}

/** Converts `QuoteInvoicing` values from (`parse`) and to (`serialize`) their JSON form. */
export const QuoteInvoicingSerializer = {
  parse(json: any, path = "$"): QuoteInvoicing {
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
      netTerms: decodeInteger(json["net_terms"], path, "net_terms"),
      purchaseOrder:
        json["purchase_order"] != null
          ? decodeString(json["purchase_order"], path, "purchase_order")
          : undefined,
    };
  },

  serialize(value: QuoteInvoicing): any {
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
