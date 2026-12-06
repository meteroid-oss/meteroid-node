// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** The add-on stays, paid: at `price`, else at its catalog price. */
export interface AddOnKept {
  /** In the subscription's currency, its major unit; the catalog price when absent. */
  price?: string | null | undefined;
  /** `keep`: names this variant of `AddOnEnd`. */
  type: "keep";
}

/** Converts `AddOnKept` values from (`parse`) and to (`serialize`) their JSON form. */
export const AddOnKeptSerializer = {
  parse(json: any, path = "$"): AddOnKept {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["price", "type"]),
      price:
        json["price"] != null
          ? decodeString(json["price"], path, "price")
          : json["price"],
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "keep")
          : "keep",
    };
  },

  serialize(value: AddOnKept): any {
    return {
      ...extraProperties(value, ["price", "type"]),
      price: value.price,
      type: value.type ?? "keep",
    };
  },
};
