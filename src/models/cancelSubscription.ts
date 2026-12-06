// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type EndTermEarly, EndTermEarlySerializer } from "./endTermEarly.js";
import { type When, WhenSerializer } from "./when.js";
/** A cancellation of the subscription. */
export interface CancelSubscription {
  /**
   * Ends the contract term early: a cancellation dated before the first day its term lets
   * the subscription end, which a lock-in (`at_term_end`) refuses without it (`409`).
   * Recorded with its reason on the subscription's activity. Refused when the term lets the
   * subscription end then (`422`).
   */
  endTermEarly?: EndTermEarly | null | undefined;
  /**
   * Why it is cancelled, kept with the cancellation; blank reads as none (`end_term_early`'s
   * reason then).
   */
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
      ...extraProperties(json, ["end_term_early", "reason", "when"]),
      endTermEarly:
        json["end_term_early"] != null
          ? EndTermEarlySerializer.parse(
              json["end_term_early"],
              decodePath(path, "end_term_early")
            )
          : json["end_term_early"],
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
      ...extraProperties(value, ["endTermEarly", "reason", "when"]),
      end_term_early:
        value.endTermEarly != null
          ? EndTermEarlySerializer.serialize(value.endTermEarly)
          : value.endTermEarly,
      reason: value.reason,
      when: value.when != null ? WhenSerializer.serialize(value.when) : value.when,
    };
  },
};
