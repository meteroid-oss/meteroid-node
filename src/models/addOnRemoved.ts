// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** The add-on is removed. */
export interface AddOnRemoved {
  /** `remove`: names this variant of `AddOnEnd`. */
  type: "remove";
}

/** Converts `AddOnRemoved` values from (`parse`) and to (`serialize`) their JSON form. */
export const AddOnRemovedSerializer = {
  parse(json: any, path = "$"): AddOnRemoved {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["type"]),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "remove")
          : "remove",
    };
  },

  serialize(value: AddOnRemoved): any {
    return {
      ...extraProperties(value, ["type"]),
      type: value.type ?? "remove",
    };
  },
};
