// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodePath } from "../decode.js";
import { type AddOnRef, AddOnRefSerializer } from "./addOnRef.js";
/** An add-on the checkout buys. */
export interface CheckoutAddOn {
  /** The add-on bought. */
  addOn: AddOnRef;
  /** Instances bought, a whole number. */
  quantity: number;
}

/** Converts `CheckoutAddOn` values from (`parse`) and to (`serialize`) their JSON form. */
export const CheckoutAddOnSerializer = {
  parse(json: any, path = "$"): CheckoutAddOn {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["add_on", "quantity"]),
      addOn: AddOnRefSerializer.parse(json["add_on"], decodePath(path, "add_on")),
      quantity: decodeInteger(json["quantity"], path, "quantity"),
    };
  },

  serialize(value: CheckoutAddOn): any {
    return {
      ...extraProperties(value, ["addOn", "quantity"]),
      add_on: AddOnRefSerializer.serialize(value.addOn),
      quantity: value.quantity,
    };
  },
};
