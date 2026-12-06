// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type Cadence, CadenceSerializer } from "./cadence.js";
import { type PriceModel, PriceModelSerializer } from "./priceModel.js";
/** Another price for one charge of the subscription: the charge keeps how it bills its product. */
export interface ChargeOverride {
  /** The charge's cadence when left out. */
  cadence?: Cadence | null | undefined;
  /** The charge, by its product's code (or id). */
  charge: string;
  /** Its name on invoices; unchanged when left out. */
  name?: string | null | undefined;
  /** Its price for this subscription, in the subscription's currency and major units. */
  price: PriceModel;
}

/** Converts `ChargeOverride` values from (`parse`) and to (`serialize`) their JSON form. */
export const ChargeOverrideSerializer = {
  parse(json: any, path = "$"): ChargeOverride {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["cadence", "charge", "name", "price"]),
      cadence:
        json["cadence"] != null
          ? CadenceSerializer.parse(json["cadence"], decodePath(path, "cadence"))
          : json["cadence"],
      charge: decodeString(json["charge"], path, "charge"),
      name:
        json["name"] != null ? decodeString(json["name"], path, "name") : json["name"],
      price: PriceModelSerializer.parse(json["price"], decodePath(path, "price")),
    };
  },

  serialize(value: ChargeOverride): any {
    return {
      ...extraProperties(value, ["cadence", "charge", "name", "price"]),
      cadence:
        value.cadence != null
          ? CadenceSerializer.serialize(value.cadence)
          : value.cadence,
      charge: value.charge,
      name: value.name,
      price: PriceModelSerializer.serialize(value.price),
    };
  },
};
