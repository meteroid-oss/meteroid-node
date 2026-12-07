// this file is @generated
import { decodeString } from "../decode.js";
/**
 * What a contract bills once: `termination_fee` ending its term early, `milestone` a milestone
 * of its payment schedule.
 */
export const ContractChargeType = {
  TerminationFee: "termination_fee",
  Milestone: "milestone",
} as const;
export type ContractChargeType =
  | (typeof ContractChargeType)[keyof typeof ContractChargeType]
  | (string & {});

/** Converts `ContractChargeType` values from (`parse`) and to (`serialize`) their JSON form. */
export const ContractChargeTypeSerializer = {
  parse(json: any, path = "$"): ContractChargeType {
    return decodeString(json, path);
  },

  serialize(value: ContractChargeType): any {
    return value;
  },
};
