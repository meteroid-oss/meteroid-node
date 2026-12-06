// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath, decodeString } from "../decode.js";
import { type CustomTaxRate, CustomTaxRateSerializer } from "./customTaxRate.js";
import { type TaxStatus, TaxStatusSerializer } from "./taxStatus.js";
/** How the customer is taxed, as written; every field may be left out. */
export interface CustomerTaxInput {
  /**
   * Tax rates applied to the customer's invoices in place of the computed ones; none by
   * default.
   */
  customRates?: CustomTaxRate[] | undefined;
  /** The legal mention printed on an exempt customer's invoices. */
  exemptionReason?: string | null | undefined;
  /** The national register identifier (SIREN/SIRET, HRB…), BT-47 of an e-invoice. */
  legalNumber?: string | null | undefined;
  /** How the customer's invoices are taxed; `taxable` by default. */
  status?: TaxStatus | undefined;
  /** The customer's VAT or tax identification number; an EU one is checked with VIES. */
  vatNumber?: string | null | undefined;
}

/** Converts `CustomerTaxInput` values from (`parse`) and to (`serialize`) their JSON form. */
export const CustomerTaxInputSerializer = {
  parse(json: any, path = "$"): CustomerTaxInput {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "custom_rates",
        "exemption_reason",
        "legal_number",
        "status",
        "vat_number",
      ]),
      customRates:
        json["custom_rates"] != null
          ? decodeList(
              json["custom_rates"],
              path,
              "custom_rates",
              (item: any, p: string, i: number) =>
                CustomTaxRateSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      exemptionReason:
        json["exemption_reason"] != null
          ? decodeString(json["exemption_reason"], path, "exemption_reason")
          : json["exemption_reason"],
      legalNumber:
        json["legal_number"] != null
          ? decodeString(json["legal_number"], path, "legal_number")
          : json["legal_number"],
      status:
        json["status"] != null
          ? TaxStatusSerializer.parse(json["status"], decodePath(path, "status"))
          : undefined,
      vatNumber:
        json["vat_number"] != null
          ? decodeString(json["vat_number"], path, "vat_number")
          : json["vat_number"],
    };
  },

  serialize(value: CustomerTaxInput): any {
    return {
      ...extraProperties(value, [
        "customRates",
        "exemptionReason",
        "legalNumber",
        "status",
        "vatNumber",
      ]),
      custom_rates:
        value.customRates != null
          ? value.customRates.map((item: any) => CustomTaxRateSerializer.serialize(item))
          : undefined,
      exemption_reason: value.exemptionReason,
      legal_number: value.legalNumber,
      status:
        value.status != null ? TaxStatusSerializer.serialize(value.status) : undefined,
      vat_number: value.vatNumber,
    };
  },
};
