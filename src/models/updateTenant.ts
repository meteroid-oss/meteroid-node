// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodeString } from "../decode.js";
/** A JSON merge patch of the tenant. */
export interface UpdateTenant {
  /**
   * Replaced whole (ISO 4217, at least one). A currency removed is refused to new customers,
   * plans and invoices; what is already in it keeps it.
   */
  availableCurrencies?: string[] | null | undefined;
}

/** Converts `UpdateTenant` values from (`parse`) and to (`serialize`) their JSON form. */
export const UpdateTenantSerializer = {
  parse(json: any, path = "$"): UpdateTenant {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["available_currencies"]),
      availableCurrencies:
        json["available_currencies"] != null
          ? decodeList(
              json["available_currencies"],
              path,
              "available_currencies",
              (item: any, p: string, i: number) => decodeString(item, p, i)
            )
          : json["available_currencies"],
    };
  },

  serialize(value: UpdateTenant): any {
    return {
      ...extraProperties(value, ["availableCurrencies"]),
      available_currencies: value.availableCurrencies,
    };
  },
};
