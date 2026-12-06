// this file is @generated
import { extraProperties } from "../json.js";
import { decodeBoolean, decodeInteger, decodeObject } from "../decode.js";
/** Whether the cancel flow runs, and how long a customer offered to stay waits for another offer. */
export interface RetentionSettings {
  /** The flow runs for a cancelling subscription; `false`: it is cancelled directly. */
  enabled: boolean;
  /** Days after a customer was offered to stay before they may be offered again, 0 to 3650. */
  offerCooldownDays: number;
}

/** Converts `RetentionSettings` values from (`parse`) and to (`serialize`) their JSON form. */
export const RetentionSettingsSerializer = {
  parse(json: any, path = "$"): RetentionSettings {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["enabled", "offer_cooldown_days"]),
      enabled: decodeBoolean(json["enabled"], path, "enabled"),
      offerCooldownDays: decodeInteger(
        json["offer_cooldown_days"],
        path,
        "offer_cooldown_days"
      ),
    };
  },

  serialize(value: RetentionSettings): any {
    return {
      ...extraProperties(value, ["enabled", "offerCooldownDays"]),
      enabled: value.enabled,
      offer_cooldown_days: value.offerCooldownDays,
    };
  },
};
