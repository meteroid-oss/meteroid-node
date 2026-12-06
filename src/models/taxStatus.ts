// this file is @generated
import { decodeString } from "../decode.js";
/**
 * How the customer's invoices are taxed: normally, not at all (with an `exemption_reason`), or
 * with the tax due by the customer (reverse charge). `taxable`: taxed at the rates that apply
 * (the default); `exempt`: no tax, the `exemption_reason` printed; `reverse_charge`: no tax
 * charged, the customer accounts for it.
 */
export const TaxStatus = {
  Taxable: "taxable",
  Exempt: "exempt",
  ReverseCharge: "reverse_charge",
} as const;
export type TaxStatus = (typeof TaxStatus)[keyof typeof TaxStatus] | (string & {});

/** Converts `TaxStatus` values from (`parse`) and to (`serialize`) their JSON form. */
export const TaxStatusSerializer = {
  parse(json: any, path = "$"): TaxStatus {
    return decodeString(json, path);
  },

  serialize(value: TaxStatus): any {
    return value;
  },
};
