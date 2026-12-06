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

export interface TermInput {
  autoRenew: boolean;
  /**
   * When it may be cancelled before the term ends; the term's own when left out. A lock-in
   * or an early-termination fee other than the term's needs full contract terms.
   */
  cancellation?: TermCancellation | null | undefined;
  /** Days before the term's end an opt-out is still taken, at most 366. */
  noticeDays?: number | undefined;
  /** Each renewal's length. */
  renewalMonths?: number | undefined;
  /** A renewal after today. */
  termEnd: string;
  /** Prices raised by this percentage at each renewal. */
  upliftPercent?: string | null | undefined;
}

/** Converts `TermInput` values from (`parse`) and to (`serialize`) their JSON form. */
export const TermInputSerializer = {
  parse(json: any, path = "$"): TermInput {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "auto_renew",
        "cancellation",
        "notice_days",
        "renewal_months",
        "term_end",
        "uplift_percent",
      ]),
      autoRenew: decodeBoolean(json["auto_renew"], path, "auto_renew"),
      cancellation:
        json["cancellation"] != null
          ? TermCancellationSerializer.parse(
              json["cancellation"],
              decodePath(path, "cancellation")
            )
          : json["cancellation"],
      noticeDays:
        json["notice_days"] != null
          ? decodeInteger(json["notice_days"], path, "notice_days")
          : undefined,
      renewalMonths:
        json["renewal_months"] != null
          ? decodeInteger(json["renewal_months"], path, "renewal_months")
          : undefined,
      termEnd: decodeString(json["term_end"], path, "term_end"),
      upliftPercent:
        json["uplift_percent"] != null
          ? decodeString(json["uplift_percent"], path, "uplift_percent")
          : json["uplift_percent"],
    };
  },

  serialize(value: TermInput): any {
    return {
      ...extraProperties(value, [
        "autoRenew",
        "cancellation",
        "noticeDays",
        "renewalMonths",
        "termEnd",
        "upliftPercent",
      ]),
      auto_renew: value.autoRenew,
      cancellation:
        value.cancellation != null
          ? TermCancellationSerializer.serialize(value.cancellation)
          : value.cancellation,
      notice_days: value.noticeDays,
      renewal_months: value.renewalMonths,
      term_end: value.termEnd,
      uplift_percent: value.upliftPercent,
    };
  },
};
