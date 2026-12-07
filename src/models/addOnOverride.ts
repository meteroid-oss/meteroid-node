// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type Cadence, CadenceSerializer } from "./cadence.js";
import { type PriceModel, PriceModelSerializer } from "./priceModel.js";
/**
 * Another price for an add-on bought: the add-on keeps how it bills its product, and a seat
 * add-on the seats `quantities` sets.
 */
export interface AddOnOverride {
  /** The cadence of the add-on's catalog price in that currency when left out. */
  cadence?: Cadence | undefined;
  /** Its name on invoices; the add-on's when left out. */
  name?: string | undefined;
  /** Its price, in the subscription's currency and major units. */
  price: PriceModel;
}

/** Converts `AddOnOverride` values from (`parse`) and to (`serialize`) their JSON form. */
export const AddOnOverrideSerializer = {
  parse(json: any, path = "$"): AddOnOverride {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["cadence", "name", "price"]),
      cadence:
        json["cadence"] != null
          ? CadenceSerializer.parse(json["cadence"], decodePath(path, "cadence"))
          : undefined,
      name: json["name"] != null ? decodeString(json["name"], path, "name") : undefined,
      price: PriceModelSerializer.parse(json["price"], decodePath(path, "price")),
    };
  },

  serialize(value: AddOnOverride): any {
    return {
      ...extraProperties(value, ["cadence", "name", "price"]),
      cadence:
        value.cadence != null ? CadenceSerializer.serialize(value.cadence) : undefined,
      name: value.name,
      price: PriceModelSerializer.serialize(value.price),
    };
  },
};
