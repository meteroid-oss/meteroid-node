// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeInteger,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type PriceId, PriceIdSerializer } from "./priceId.js";
import { type PriceModel, PriceModelSerializer } from "./priceModel.js";
/**
 * An add-on over a phase: added at its catalog price, at one amount (`price`), a price of any
 * model (`model`), another catalog price of its product (`price_id`) or `free`, or `removed`.
 * One the phase adds and the next leaves out ends there.
 */
export interface PhaseAddOn {
  /** By its id or its code; responses name it by code. */
  addOn: string;
  free?: boolean | undefined;
  /**
   * A price of any model, in the subscription's currency and major units: the add-on keeps
   * how it bills its product.
   */
  model?: PriceModel | undefined;
  /** Read only. */
  name?: string | undefined;
  /** One amount, in the subscription's currency. */
  price?: string | undefined;
  /** A catalog price of the add-on's product, in the subscription's currency. */
  priceId?: PriceId | undefined;
  /** Instances held, 1 to 2147483647; 1 when left out. */
  quantity?: number | undefined;
  removed?: boolean | undefined;
}

/** Converts `PhaseAddOn` values from (`parse`) and to (`serialize`) their JSON form. */
export const PhaseAddOnSerializer = {
  parse(json: any, path = "$"): PhaseAddOn {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "add_on",
        "free",
        "model",
        "name",
        "price",
        "price_id",
        "quantity",
        "removed",
      ]),
      addOn: decodeString(json["add_on"], path, "add_on"),
      free: json["free"] != null ? decodeBoolean(json["free"], path, "free") : undefined,
      model:
        json["model"] != null
          ? PriceModelSerializer.parse(json["model"], decodePath(path, "model"))
          : undefined,
      name: json["name"] != null ? decodeString(json["name"], path, "name") : undefined,
      price:
        json["price"] != null ? decodeString(json["price"], path, "price") : undefined,
      priceId:
        json["price_id"] != null
          ? PriceIdSerializer.parse(json["price_id"], decodePath(path, "price_id"))
          : undefined,
      quantity:
        json["quantity"] != null
          ? decodeInteger(json["quantity"], path, "quantity")
          : undefined,
      removed:
        json["removed"] != null
          ? decodeBoolean(json["removed"], path, "removed")
          : undefined,
    };
  },

  serialize(value: PhaseAddOn): any {
    return {
      ...extraProperties(value, [
        "addOn",
        "free",
        "model",
        "name",
        "price",
        "priceId",
        "quantity",
        "removed",
      ]),
      add_on: value.addOn,
      free: value.free,
      model:
        value.model != null ? PriceModelSerializer.serialize(value.model) : undefined,
      name: value.name,
      price: value.price,
      price_id:
        value.priceId != null ? PriceIdSerializer.serialize(value.priceId) : undefined,
      quantity: value.quantity,
      removed: value.removed,
    };
  },
};
