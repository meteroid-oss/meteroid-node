// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";

export interface AttributedToTypeVariant {
  kind: "type";
  property?: string | null | undefined;
  typeId: string;
}

/** Converts `AttributedToTypeVariant` values from (`parse`) and to (`serialize`) their JSON form. */
export const AttributedToTypeVariantSerializer = {
  parse(json: any, path = "$"): AttributedToTypeVariant {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["kind", "property", "type_id"]),
      kind:
        json["kind"] != null
          ? (decodeString(json["kind"], path, "kind") as "type")
          : "type",
      property:
        json["property"] != null
          ? decodeString(json["property"], path, "property")
          : json["property"],
      typeId: decodeString(json["type_id"], path, "type_id"),
    };
  },

  serialize(value: AttributedToTypeVariant): any {
    return {
      ...extraProperties(value, ["kind", "property", "typeId"]),
      kind: value.kind ?? "type",
      property: value.property,
      type_id: value.typeId,
    };
  },
};
