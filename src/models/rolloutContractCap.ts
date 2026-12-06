// this file is @generated
import { decodeString } from "../decode.js";
/**
 * What a contract's increase is capped by: `contract_uplift` (its term's own, none without
 * one) or `rollout_cap` (`cap_percent`).
 */
export const RolloutContractCap = {
  ContractUplift: "contract_uplift",
  RolloutCap: "rollout_cap",
} as const;
export type RolloutContractCap =
  | (typeof RolloutContractCap)[keyof typeof RolloutContractCap]
  | (string & {});

/** Converts `RolloutContractCap` values from (`parse`) and to (`serialize`) their JSON form. */
export const RolloutContractCapSerializer = {
  parse(json: any, path = "$"): RolloutContractCap {
    return decodeString(json, path);
  },

  serialize(value: RolloutContractCap): any {
    return value;
  },
};
