// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeDateTime,
  decodeInteger,
  decodeMap,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type CreditUnitId, CreditUnitIdSerializer } from "./creditUnitId.js";
import { type ProductRef, ProductRefSerializer } from "./productRef.js";
/**
 * A denomination usage is priced and credit granted in instead of money, with its selling price
 * per currency.
 */
export interface CreditUnit {
  /** No new price, pack or grant may use it; what uses it keeps working. */
  archived: boolean;
  /** 4 to 64 characters A-Z, 0-9 or `_`, starting with a letter; immutable. */
  code: string;
  createdAt: Date;
  id: CreditUnitId;
  /** "Credit". */
  name: string;
  /** "Credits". */
  pluralName: string;
  /** Decimal places of an amount in the unit, 0 to 6; immutable. */
  precision: number;
  /** The price of one unit per currency, in its major unit. */
  prices: { [key: string]: string };
  /**
   * The product its sales are booked under (tax category, accounting code); none: the unit is
   * not sold.
   */
  product?: ProductRef | undefined;
  /** Printed beside amounts in the unit, at most 8 characters. */
  symbol?: string | undefined;
  updatedAt: Date;
}

/** Converts `CreditUnit` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreditUnitSerializer = {
  parse(json: any, path = "$"): CreditUnit {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "archived",
        "code",
        "created_at",
        "id",
        "name",
        "plural_name",
        "precision",
        "prices",
        "product",
        "symbol",
        "updated_at",
      ]),
      archived: decodeBoolean(json["archived"], path, "archived"),
      code: decodeString(json["code"], path, "code"),
      createdAt: decodeDateTime(json["created_at"], path, "created_at"),
      id: CreditUnitIdSerializer.parse(json["id"], decodePath(path, "id")),
      name: decodeString(json["name"], path, "name"),
      pluralName: decodeString(json["plural_name"], path, "plural_name"),
      precision: decodeInteger(json["precision"], path, "precision"),
      prices: decodeMap(
        json["prices"],
        path,
        "prices",
        (entry: any, p: string, key: string) => decodeString(entry, p, key)
      ),
      product:
        json["product"] != null
          ? ProductRefSerializer.parse(json["product"], decodePath(path, "product"))
          : undefined,
      symbol:
        json["symbol"] != null ? decodeString(json["symbol"], path, "symbol") : undefined,
      updatedAt: decodeDateTime(json["updated_at"], path, "updated_at"),
    };
  },

  serialize(value: CreditUnit): any {
    return {
      ...extraProperties(value, [
        "archived",
        "code",
        "createdAt",
        "id",
        "name",
        "pluralName",
        "precision",
        "prices",
        "product",
        "symbol",
        "updatedAt",
      ]),
      archived: value.archived,
      code: value.code,
      created_at: value.createdAt,
      id: CreditUnitIdSerializer.serialize(value.id),
      name: value.name,
      plural_name: value.pluralName,
      precision: value.precision,
      prices: value.prices,
      product:
        value.product != null ? ProductRefSerializer.serialize(value.product) : undefined,
      symbol: value.symbol,
      updated_at: value.updatedAt,
    };
  },
};
