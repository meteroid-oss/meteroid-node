// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath, decodeString } from "../decode.js";
import { type CustomTaxRate, CustomTaxRateSerializer } from "./customTaxRate.js";
import { type TaxStatus, TaxStatusSerializer } from "./taxStatus.js";
import { type VatNumberStatus, VatNumberStatusSerializer } from "./vatNumberStatus.js";
/** How the customer is taxed, and the identifiers its invoices carry. */
export interface CustomerTax {
  /**
   * Tax rates applied to the customer's invoices in place of the computed ones; empty when
   * the computed ones apply.
   */
  customRates: CustomTaxRate[];
  /** The legal mention printed on an exempt customer's invoices. */
  exemptionReason?: string | undefined;
  /** The national register identifier (SIREN/SIRET, HRB…), BT-47 of an e-invoice. */
  legalNumber?: string | undefined;
  /** How the customer's invoices are taxed. */
  status: TaxStatus;
  /** The customer's VAT or tax identification number, printed on its invoices. */
  vatNumber?: string | undefined;
  /** The VIES check of `vat_number`; absent when there is none to check. */
  vatNumberStatus?: VatNumberStatus | undefined;
}

/** Converts `CustomerTax` values from (`parse`) and to (`serialize`) their JSON form. */
export const CustomerTaxSerializer = {
  parse(json: any, path = "$"): CustomerTax {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "custom_rates",
        "exemption_reason",
        "legal_number",
        "status",
        "vat_number",
        "vat_number_status",
      ]),
      customRates: decodeList(
        json["custom_rates"],
        path,
        "custom_rates",
        (item: any, p: string, i: number) =>
          CustomTaxRateSerializer.parse(item, decodePath(p, i))
      ),
      exemptionReason:
        json["exemption_reason"] != null
          ? decodeString(json["exemption_reason"], path, "exemption_reason")
          : undefined,
      legalNumber:
        json["legal_number"] != null
          ? decodeString(json["legal_number"], path, "legal_number")
          : undefined,
      status: TaxStatusSerializer.parse(json["status"], decodePath(path, "status")),
      vatNumber:
        json["vat_number"] != null
          ? decodeString(json["vat_number"], path, "vat_number")
          : undefined,
      vatNumberStatus:
        json["vat_number_status"] != null
          ? VatNumberStatusSerializer.parse(
              json["vat_number_status"],
              decodePath(path, "vat_number_status")
            )
          : undefined,
    };
  },

  serialize(value: CustomerTax): any {
    return {
      ...extraProperties(value, [
        "customRates",
        "exemptionReason",
        "legalNumber",
        "status",
        "vatNumber",
        "vatNumberStatus",
      ]),
      custom_rates: value.customRates.map((item: any) =>
        CustomTaxRateSerializer.serialize(item)
      ),
      exemption_reason: value.exemptionReason,
      legal_number: value.legalNumber,
      status: TaxStatusSerializer.serialize(value.status),
      vat_number: value.vatNumber,
      vat_number_status:
        value.vatNumberStatus != null
          ? VatNumberStatusSerializer.serialize(value.vatNumberStatus)
          : undefined,
    };
  },
};
