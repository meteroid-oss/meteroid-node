// this file is @generated
import { extraProperties } from "../json.js";
import { decodeBoolean, decodeInteger, decodeObject } from "../decode.js";
/** A merge patch of the settings: a field left out is unchanged. */
export interface UpdateRetentionSettings {
  /** Turning the flow on needs it in your plan; turning it off never does. */
  enabled?: boolean | null | undefined;
  /** 0 to 3650. */
  offerCooldownDays?: number | null | undefined;
}

/** Converts `UpdateRetentionSettings` values from (`parse`) and to (`serialize`) their JSON form. */
export const UpdateRetentionSettingsSerializer = {
  parse(json: any, path = "$"): UpdateRetentionSettings {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["enabled", "offer_cooldown_days"]),
      enabled:
        json["enabled"] != null
          ? decodeBoolean(json["enabled"], path, "enabled")
          : json["enabled"],
      offerCooldownDays:
        json["offer_cooldown_days"] != null
          ? decodeInteger(json["offer_cooldown_days"], path, "offer_cooldown_days")
          : json["offer_cooldown_days"],
    };
  },

  serialize(value: UpdateRetentionSettings): any {
    return {
      ...extraProperties(value, ["enabled", "offerCooldownDays"]),
      enabled: value.enabled,
      offer_cooldown_days: value.offerCooldownDays,
    };
  },
};
