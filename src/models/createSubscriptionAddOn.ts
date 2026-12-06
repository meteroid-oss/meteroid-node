// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodePath, decodeString } from "../decode.js";
import { type AddOnOverride, AddOnOverrideSerializer } from "./addOnOverride.js";
/**
 * An add-on bought with a new subscription or quote: at its catalog price, or at its own
 * (`override`).
 */
export interface CreateSubscriptionAddOn {
  /** The add-on, by code or id. */
  addOn: string;
  /**
   * Its price for this subscription in place of its catalog price; the catalog price when left
   * out.
   */
  override?: AddOnOverride | null | undefined;
  /** Instances held, a whole number from 1 to 2147483647; 1 when left out. */
  quantity?: number | undefined;
}

/** Converts `CreateSubscriptionAddOn` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreateSubscriptionAddOnSerializer = {
  parse(json: any, path = "$"): CreateSubscriptionAddOn {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["add_on", "override", "quantity"]),
      addOn: decodeString(json["add_on"], path, "add_on"),
      override:
        json["override"] != null
          ? AddOnOverrideSerializer.parse(json["override"], decodePath(path, "override"))
          : json["override"],
      quantity:
        json["quantity"] != null
          ? decodeInteger(json["quantity"], path, "quantity")
          : undefined,
    };
  },

  serialize(value: CreateSubscriptionAddOn): any {
    return {
      ...extraProperties(value, ["addOn", "override", "quantity"]),
      add_on: value.addOn,
      override:
        value.override != null
          ? AddOnOverrideSerializer.serialize(value.override)
          : value.override,
      quantity: value.quantity,
    };
  },
};
