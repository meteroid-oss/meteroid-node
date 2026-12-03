// this file is @generated
import { extraProperties } from "../json.js";
import { decodeBoolean, decodeObject, decodeString } from "../decode.js";
/** A limit counted by your app: its value and the count reported. */
export interface AppCountedEffectiveEntitlementValue {
  enabled: boolean;
  limit?: string | null | undefined;
  type: "APP_COUNTED";
  used?: string | null | undefined;
}

/** Converts `AppCountedEffectiveEntitlementValue` values from (`parse`) and to (`serialize`) their JSON form. */
export const AppCountedEffectiveEntitlementValueSerializer = {
  parse(json: any, path = "$"): AppCountedEffectiveEntitlementValue {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["enabled", "limit", "type", "used"]),
      enabled: decodeBoolean(json["enabled"], path, "enabled"),
      limit:
        json["limit"] != null
          ? decodeString(json["limit"], path, "limit")
          : json["limit"],
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "APP_COUNTED")
          : "APP_COUNTED",
      used:
        json["used"] != null ? decodeString(json["used"], path, "used") : json["used"],
    };
  },

  serialize(value: AppCountedEffectiveEntitlementValue): any {
    return {
      ...extraProperties(value, ["enabled", "limit", "type", "used"]),
      enabled: value.enabled,
      limit: value.limit,
      type: value.type ?? "APP_COUNTED",
      used: value.used,
    };
  },
};
