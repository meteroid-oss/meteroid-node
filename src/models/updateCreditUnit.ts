// this file is @generated
import { extraProperties } from "../json.js";
import { decodeMap, decodeObject, decodeString } from "../decode.js";
/**
 * A merge patch: a field left out is unchanged, `null` clears it. In `prices`, a currency set
 * replaces its price (the previous one is kept for what pinned it) and `null` stops selling the
 * unit in that currency; currencies left out keep theirs.
 */
export interface UpdateCreditUnit {
  name?: string | null | undefined;
  pluralName?: string | null | undefined;
  /** The prices to set, by currency; `null` archives a currency's price. */
  prices?: { [key: string]: string | null } | null | undefined;
  /** The product its sales are booked under, by code or id; `null`: the unit is no longer sold. */
  product?: string | null | undefined;
  symbol?: string | null | undefined;
}

/** Converts `UpdateCreditUnit` values from (`parse`) and to (`serialize`) their JSON form. */
export const UpdateCreditUnitSerializer = {
  parse(json: any, path = "$"): UpdateCreditUnit {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["name", "plural_name", "prices", "product", "symbol"]),
      name:
        json["name"] != null ? decodeString(json["name"], path, "name") : json["name"],
      pluralName:
        json["plural_name"] != null
          ? decodeString(json["plural_name"], path, "plural_name")
          : json["plural_name"],
      prices:
        json["prices"] != null
          ? decodeMap(
              json["prices"],
              path,
              "prices",
              (entry: any, p: string, key: string) =>
                entry == null ? null : decodeString(entry, p, key)
            )
          : json["prices"],
      product:
        json["product"] != null
          ? decodeString(json["product"], path, "product")
          : json["product"],
      symbol:
        json["symbol"] != null
          ? decodeString(json["symbol"], path, "symbol")
          : json["symbol"],
    };
  },

  serialize(value: UpdateCreditUnit): any {
    return {
      ...extraProperties(value, ["name", "pluralName", "prices", "product", "symbol"]),
      name: value.name,
      plural_name: value.pluralName,
      prices: value.prices,
      product: value.product,
      symbol: value.symbol,
    };
  },
};
