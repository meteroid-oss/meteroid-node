// this file is @generated
import { extraProperties } from "../json.js";
import { decodeMap, decodeObject } from "../decode.js";
/** What the change behind an `*.updated` event replaced, beside its `data`. */
export interface PreviousAttributes {
  /**
   * The previous value of each custom property the change set, replaced or removed (`null`
   * where it was unset).
   */
  customProperties?: { [key: string]: unknown } | undefined;
}

/** Converts `PreviousAttributes` values from (`parse`) and to (`serialize`) their JSON form. */
export const PreviousAttributesSerializer = {
  parse(json: any, path = "$"): PreviousAttributes {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["custom_properties"]),
      customProperties:
        json["custom_properties"] != null
          ? decodeMap(
              json["custom_properties"],
              path,
              "custom_properties",
              (entry: any) => entry
            )
          : undefined,
    };
  },

  serialize(value: PreviousAttributes): any {
    return {
      ...extraProperties(value, ["customProperties"]),
      custom_properties: value.customProperties,
    };
  },
};
