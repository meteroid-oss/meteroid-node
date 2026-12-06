// this file is @generated
import { extraProperties } from "../json.js";
import { decodeBoolean, decodeObject, decodeString } from "../decode.js";
/** An operator ending a contract term before the day it lets the subscription end. */
export interface EndTermEarly {
  /** Why the term ends early, 1 to 500 characters. */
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
}

/** Converts `EndTermEarly` values from (`parse`) and to (`serialize`) their JSON form. */
export const EndTermEarlySerializer = {
  parse(json: any, path = "$"): EndTermEarly {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["reason", "refund_unused", "waive_charges"]),
      reason: decodeString(json["reason"], path, "reason"),
      refundUnused:
        json["refund_unused"] != null
          ? decodeBoolean(json["refund_unused"], path, "refund_unused")
          : undefined,
      waiveCharges:
        json["waive_charges"] != null
          ? decodeBoolean(json["waive_charges"], path, "waive_charges")
          : undefined,
    };
  },

  serialize(value: EndTermEarly): any {
    return {
      ...extraProperties(value, ["reason", "refundUnused", "waiveCharges"]),
      reason: value.reason,
      refund_unused: value.refundUnused,
      waive_charges: value.waiveCharges,
    };
  },
};
