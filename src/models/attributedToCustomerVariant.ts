// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";

export interface AttributedToCustomerVariant {
  kind: "customer";
}

/** Converts `AttributedToCustomerVariant` values from (`parse`) and to (`serialize`) their JSON form. */
export const AttributedToCustomerVariantSerializer = {
  parse(json: any, path = "$"): AttributedToCustomerVariant {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["kind"]),
      kind:
        json["kind"] != null
          ? (decodeString(json["kind"], path, "kind") as "customer")
          : "customer",
    };
  },

  serialize(value: AttributedToCustomerVariant): any {
    return {
      ...extraProperties(value, ["kind"]),
      kind: value.kind ?? "customer",
    };
  },
};
