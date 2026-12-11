// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type When, WhenSerializer } from "./when.js";
/** A cancellation of the subscription. */
export interface CancelSubscription {
  /** Why it is cancelled, kept with the cancellation; blank reads as none. */
  reason?: string | null | undefined;
  /**
   * Required: `immediate`, `period_end` or `date` (today or later, not after the
   * subscription's own end).
   */
  when?: When | null | undefined;
}

/** Converts `CancelSubscription` values from (`parse`) and to (`serialize`) their JSON form. */
export const CancelSubscriptionSerializer = {
  parse(json: any, path = "$"): CancelSubscription {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["reason", "when"]),
      reason:
        json["reason"] != null
          ? decodeString(json["reason"], path, "reason")
          : json["reason"],
      when:
        json["when"] != null
          ? WhenSerializer.parse(json["when"], decodePath(path, "when"))
          : json["when"],
    };
  },

  serialize(value: CancelSubscription): any {
    return {
      ...extraProperties(value, ["reason", "when"]),
      reason: value.reason,
      when: value.when != null ? WhenSerializer.serialize(value.when) : value.when,
    };
  },
};
