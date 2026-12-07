// this file is @generated
import { decodeString } from "../decode.js";
/**
 * What dates a renewal: the contract term, an annual or semiannual period, an end date, or a
 * scheduled cancellation.
 */
export const RenewalSource = {
  Term: "term",
  Period: "period",
  EndDate: "end_date",
  Cancellation: "cancellation",
} as const;
export type RenewalSource =
  | (typeof RenewalSource)[keyof typeof RenewalSource]
  | (string & {});

/** Converts `RenewalSource` values from (`parse`) and to (`serialize`) their JSON form. */
export const RenewalSourceSerializer = {
  parse(json: any, path = "$"): RenewalSource {
    return decodeString(json, path);
  },

  serialize(value: RenewalSource): any {
    return value;
  },
};
