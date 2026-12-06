// this file is @generated
import { decodeString } from "../decode.js";
/** Who decides for a sales-led subscription: `owner_review` (its account owner) or `automatic`. */
export const RolloutSalesLed = {
  OwnerReview: "owner_review",
  Automatic: "automatic",
} as const;
export type RolloutSalesLed =
  | (typeof RolloutSalesLed)[keyof typeof RolloutSalesLed]
  | (string & {});

/** Converts `RolloutSalesLed` values from (`parse`) and to (`serialize`) their JSON form. */
export const RolloutSalesLedSerializer = {
  parse(json: any, path = "$"): RolloutSalesLed {
    return decodeString(json, path);
  },

  serialize(value: RolloutSalesLed): any {
    return value;
  },
};
