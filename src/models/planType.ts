// this file is @generated
import { decodeString } from "../decode.js";
/**
 * What kind of plan it is: `standard`, sold to anyone; `free`, subscribed without a payment
 * method; `custom`, negotiated for one customer.
 */
export const PlanType = {
  Standard: "standard",
  Free: "free",
  Custom: "custom",
} as const;
export type PlanType = (typeof PlanType)[keyof typeof PlanType] | (string & {});

/** Converts `PlanType` values from (`parse`) and to (`serialize`) their JSON form. */
export const PlanTypeSerializer = {
  parse(json: any, path = "$"): PlanType {
    return decodeString(json, path);
  },

  serialize(value: PlanType): any {
    return value;
  },
};
