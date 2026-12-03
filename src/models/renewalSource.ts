// this file is @generated
import { decodeString } from "../decode.js";
/**
 * What dates the renewal: the contract term, an annual or semiannual period, an end date, or a
 * scheduled cancellation.
 */
export const RenewalSource = {
  Term: "TERM",
  Period: "PERIOD",
  EndDate: "END_DATE",
  Cancellation: "CANCELLATION",
} as const;
export type RenewalSource = (typeof RenewalSource)[keyof typeof RenewalSource];

/** Converts `RenewalSource` values from (`parse`) and to (`serialize`) their JSON form. */
export const RenewalSourceSerializer = {
  parse(json: any, path = "$"): RenewalSource {
    return decodeString(json, path) as RenewalSource;
  },

  serialize(value: RenewalSource | (string & {})): any {
    return value;
  },
};
