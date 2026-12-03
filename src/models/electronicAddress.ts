// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** BT-34 / BT-49 — where a party receives e-invoices. */
export interface ElectronicAddress {
  /**
   * CEF EAS scheme: `0225` for the French e-invoicing directory, `0088` for a GLN,
   * `EM` for an email.
   */
  scheme: string;
  /**
   * The address under the scheme. For `0225`: the SIREN, optionally followed by
   * `_`-separated parts such as a SIRET and a routing code.
   */
  value: string;
}

/** Converts `ElectronicAddress` values from (`parse`) and to (`serialize`) their JSON form. */
export const ElectronicAddressSerializer = {
  parse(json: any, path = "$"): ElectronicAddress {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["scheme", "value"]),
      scheme: decodeString(json["scheme"], path, "scheme"),
      value: decodeString(json["value"], path, "value"),
    };
  },

  serialize(value: ElectronicAddress): any {
    return {
      ...extraProperties(value, ["scheme", "value"]),
      scheme: value.scheme,
      value: value.value,
    };
  },
};
