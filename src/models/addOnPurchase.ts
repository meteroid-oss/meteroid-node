// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodeString } from "../decode.js";
/** An add-on bought with the subscription, or added by an amendment. */
export interface AddOnPurchase {
  /** The add-on, by code or id. */
  addOn: string;
  /** Instances held, a whole number from 1 to 2147483647; 1 when left out. */
  quantity?: number | undefined;
}

/** Converts `AddOnPurchase` values from (`parse`) and to (`serialize`) their JSON form. */
export const AddOnPurchaseSerializer = {
  parse(json: any, path = "$"): AddOnPurchase {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["add_on", "quantity"]),
      addOn: decodeString(json["add_on"], path, "add_on"),
      quantity:
        json["quantity"] != null
          ? decodeInteger(json["quantity"], path, "quantity")
          : undefined,
    };
  },

  serialize(value: AddOnPurchase): any {
    return {
      ...extraProperties(value, ["addOn", "quantity"]),
      add_on: value.addOn,
      quantity: value.quantity,
    };
  },
};
