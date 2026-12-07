// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeMap, decodeObject, decodeString } from "../decode.js";
/** A credit unit to create, with its product and prices. */
export interface CreateCreditUnit {
  /** 4 to 64 characters A-Z, 0-9 or `_`, starting with a letter (upper-cased); immutable. */
  code: string;
  /** What one unit is called ("Credit"), at most 64 characters. */
  name: string;
  /** What several units are called ("Credits"), at most 64 characters. */
  pluralName: string;
  /** Decimal places of an amount in the unit, 0 to 6; immutable. */
  precision: number;
  /** The price of one unit per currency (`{"EUR": "0.01"}`). */
  prices?: { [key: string]: string } | undefined;
  /**
   * The product its sales are booked under, by code or id; without one, top-ups of the unit
   * are refused until it is set.
   */
  product?: string | null | undefined;
  /** Printed beside amounts in the unit, at most 8 characters; blank reads as none. */
  symbol?: string | null | undefined;
}

/** Converts `CreateCreditUnit` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreateCreditUnitSerializer = {
  parse(json: any, path = "$"): CreateCreditUnit {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "code",
        "name",
        "plural_name",
        "precision",
        "prices",
        "product",
        "symbol",
      ]),
      code: decodeString(json["code"], path, "code"),
      name: decodeString(json["name"], path, "name"),
      pluralName: decodeString(json["plural_name"], path, "plural_name"),
      precision: decodeInteger(json["precision"], path, "precision"),
      prices:
        json["prices"] != null
          ? decodeMap(
              json["prices"],
              path,
              "prices",
              (entry: any, p: string, key: string) => decodeString(entry, p, key)
            )
          : undefined,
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

  serialize(value: CreateCreditUnit): any {
    return {
      ...extraProperties(value, [
        "code",
        "name",
        "pluralName",
        "precision",
        "prices",
        "product",
        "symbol",
      ]),
      code: value.code,
      name: value.name,
      plural_name: value.pluralName,
      precision: value.precision,
      prices: value.prices,
      product: value.product,
      symbol: value.symbol,
    };
  },
};
