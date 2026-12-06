// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** A choice of a `single_select` or `multi_select` property. */
export interface CustomPropertyOption {
  /** Shown in place of the value. */
  label?: string | null | undefined;
  /** The value a resource holds when it is chosen. */
  value: string;
}

/** Converts `CustomPropertyOption` values from (`parse`) and to (`serialize`) their JSON form. */
export const CustomPropertyOptionSerializer = {
  parse(json: any, path = "$"): CustomPropertyOption {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["label", "value"]),
      label:
        json["label"] != null
          ? decodeString(json["label"], path, "label")
          : json["label"],
      value: decodeString(json["value"], path, "value"),
    };
  },

  serialize(value: CustomPropertyOption): any {
    return {
      ...extraProperties(value, ["label", "value"]),
      label: value.label,
      value: value.value,
    };
  },
};
