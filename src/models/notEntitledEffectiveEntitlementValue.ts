// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** A value feature the customer isn't entitled to, or one read without the resource it needs. */
export interface NotEntitledEffectiveEntitlementValue {
  type: "NOT_ENTITLED";
}

/** Converts `NotEntitledEffectiveEntitlementValue` values from (`parse`) and to (`serialize`) their JSON form. */
export const NotEntitledEffectiveEntitlementValueSerializer = {
  parse(json: any, path = "$"): NotEntitledEffectiveEntitlementValue {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["type"]),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "NOT_ENTITLED")
          : "NOT_ENTITLED",
    };
  },

  serialize(value: NotEntitledEffectiveEntitlementValue): any {
    return {
      ...extraProperties(value, ["type"]),
      type: value.type ?? "NOT_ENTITLED",
    };
  },
};
