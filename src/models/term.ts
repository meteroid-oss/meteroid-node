// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeInteger,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type TermCancellation, TermCancellationSerializer } from "./termCancellation.js";
/** The contract term: where it ends and whether it renews. */
export interface Term {
  autoRenew: boolean;
  /**
   * When it may be cancelled before the term ends: `anytime`, `at_term_end` (a lock-in,
   * ended earlier only with `end_term_early` on `POST …/cancel`), or `with_fee`.
   */
  cancellation: TermCancellation;
  /** The last day an opt-out is taken. */
  noticeCutoff: string;
  noticeDays: number;
  renewalMonths: number;
  termEnd: string;
  upliftPercent: string | null;
}

/** Converts `Term` values from (`parse`) and to (`serialize`) their JSON form. */
export const TermSerializer = {
  parse(json: any, path = "$"): Term {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "auto_renew",
        "cancellation",
        "notice_cutoff",
        "notice_days",
        "renewal_months",
        "term_end",
        "uplift_percent",
      ]),
      autoRenew: decodeBoolean(json["auto_renew"], path, "auto_renew"),
      cancellation: TermCancellationSerializer.parse(
        json["cancellation"],
        decodePath(path, "cancellation")
      ),
      noticeCutoff: decodeString(json["notice_cutoff"], path, "notice_cutoff"),
      noticeDays: decodeInteger(json["notice_days"], path, "notice_days"),
      renewalMonths: decodeInteger(json["renewal_months"], path, "renewal_months"),
      termEnd: decodeString(json["term_end"], path, "term_end"),
      upliftPercent:
        json["uplift_percent"] != null
          ? decodeString(json["uplift_percent"], path, "uplift_percent")
          : json["uplift_percent"],
    };
  },

  serialize(value: Term): any {
    return {
      ...extraProperties(value, [
        "autoRenew",
        "cancellation",
        "noticeCutoff",
        "noticeDays",
        "renewalMonths",
        "termEnd",
        "upliftPercent",
      ]),
      auto_renew: value.autoRenew,
      cancellation: TermCancellationSerializer.serialize(value.cancellation),
      notice_cutoff: value.noticeCutoff,
      notice_days: value.noticeDays,
      renewal_months: value.renewalMonths,
      term_end: value.termEnd,
      uplift_percent: value.upliftPercent,
    };
  },
};
