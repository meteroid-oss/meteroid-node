// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodePath, decodeString } from "../decode.js";
import { type AddOnOverride, AddOnOverrideSerializer } from "./addOnOverride.js";
import { type AddOnRef, AddOnRefSerializer } from "./addOnRef.js";
/** An add-on the quote sells. */
export interface QuotedAddOn {
  addOn: AddOnRef;
  name: string;
  /**
   * Its price when the quote sells it at its own, not one of the add-on's, as a write takes
   * it; absent at the add-on's price.
   */
  override?: AddOnOverride | undefined;
  quantity: number;
}

/** Converts `QuotedAddOn` values from (`parse`) and to (`serialize`) their JSON form. */
export const QuotedAddOnSerializer = {
  parse(json: any, path = "$"): QuotedAddOn {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["add_on", "name", "override", "quantity"]),
      addOn: AddOnRefSerializer.parse(json["add_on"], decodePath(path, "add_on")),
      name: decodeString(json["name"], path, "name"),
      override:
        json["override"] != null
          ? AddOnOverrideSerializer.parse(json["override"], decodePath(path, "override"))
          : undefined,
      quantity: decodeInteger(json["quantity"], path, "quantity"),
    };
  },

  serialize(value: QuotedAddOn): any {
    return {
      ...extraProperties(value, ["addOn", "name", "override", "quantity"]),
      add_on: AddOnRefSerializer.serialize(value.addOn),
      name: value.name,
      override:
        value.override != null
          ? AddOnOverrideSerializer.serialize(value.override)
          : undefined,
      quantity: value.quantity,
    };
  },
};
