// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type Money, MoneySerializer } from "./money.js";
import { type TermCancellation, TermCancellationSerializer } from "./termCancellation.js";
/**
 * What ending the contract term early bills, on the final invoice beside the period's charges
 * (`documents`).
 */
export interface EarlyTermination {
  /** The term's cancellation policy. */
  cancellation: TermCancellation;
  /** The early-termination fee billed; absent when the policy bills none or it is waived. */
  fee?: Money | undefined;
  /** The first day the term lets the subscription end. */
  freeOn: string;
  /**
   * The milestones of the payment schedule not billed yet, billed on the ending; 0 when
   * waived.
   */
  milestones: Money;
}

/** Converts `EarlyTermination` values from (`parse`) and to (`serialize`) their JSON form. */
export const EarlyTerminationSerializer = {
  parse(json: any, path = "$"): EarlyTermination {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["cancellation", "fee", "free_on", "milestones"]),
      cancellation: TermCancellationSerializer.parse(
        json["cancellation"],
        decodePath(path, "cancellation")
      ),
      fee:
        json["fee"] != null
          ? MoneySerializer.parse(json["fee"], decodePath(path, "fee"))
          : undefined,
      freeOn: decodeString(json["free_on"], path, "free_on"),
      milestones: MoneySerializer.parse(
        json["milestones"],
        decodePath(path, "milestones")
      ),
    };
  },

  serialize(value: EarlyTermination): any {
    return {
      ...extraProperties(value, ["cancellation", "fee", "freeOn", "milestones"]),
      cancellation: TermCancellationSerializer.serialize(value.cancellation),
      fee: value.fee != null ? MoneySerializer.serialize(value.fee) : undefined,
      free_on: value.freeOn,
      milestones: MoneySerializer.serialize(value.milestones),
    };
  },
};
