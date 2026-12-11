// this file is @generated
import { extraProperties } from "../json.js";
import { decodeBoolean, decodeObject, decodePath, decodeString } from "../decode.js";
import { type When, WhenSerializer } from "./when.js";
/** An operator ending a contract term before the day it lets the subscription end. */
export interface EndTermEarlyInput {
  /**
   * Why the term ends early, 1 to 500 characters; kept with the cancellation and recorded on
   * the subscription's activity.
   */
  reason: string;
  /**
   * Give back the unused time billed in advance for the period it ends in, which an early
   * ending keeps otherwise.
   */
  refundUnused?: boolean | undefined;
  /**
   * Bill neither the early-termination fee nor the milestones of the payment schedule not
   * billed yet.
   */
  waiveCharges?: boolean | undefined;
  /** Required: `immediate`, `period_end` or `date`, as a cancellation's. */
  when?: When | null | undefined;
}

/** Converts `EndTermEarlyInput` values from (`parse`) and to (`serialize`) their JSON form. */
export const EndTermEarlyInputSerializer = {
  parse(json: any, path = "$"): EndTermEarlyInput {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["reason", "refund_unused", "waive_charges", "when"]),
      reason: decodeString(json["reason"], path, "reason"),
      refundUnused:
        json["refund_unused"] != null
          ? decodeBoolean(json["refund_unused"], path, "refund_unused")
          : undefined,
      waiveCharges:
        json["waive_charges"] != null
          ? decodeBoolean(json["waive_charges"], path, "waive_charges")
          : undefined,
      when:
        json["when"] != null
          ? WhenSerializer.parse(json["when"], decodePath(path, "when"))
          : json["when"],
    };
  },

  serialize(value: EndTermEarlyInput): any {
    return {
      ...extraProperties(value, ["reason", "refundUnused", "waiveCharges", "when"]),
      reason: value.reason,
      refund_unused: value.refundUnused,
      waive_charges: value.waiveCharges,
      when: value.when != null ? WhenSerializer.serialize(value.when) : value.when,
    };
  },
};
