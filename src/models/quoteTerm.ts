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
/**
 * The contract term the quote signs (Enterprise): its subscription ends `term_months` after its
 * start, and renews by `renewal_months` when `auto_renew`.
 */
export interface QuoteTerm {
  /** True when left out. */
  autoRenew?: boolean | undefined;
  /** When it may be cancelled before its term ends; `anytime` when left out. */
  cancellation?: TermCancellation | undefined;
  /**
   * Days before a term's end an opt-out is still accepted, fewer than the term lasts
   * (28 days a month of `term_months`); 0 when left out.
   */
  noticeDays?: number | undefined;
  /** Each renewal's length, 1 to 120; `term_months` when left out. */
  renewalMonths?: number | undefined;
  /** 1 to 120, a whole number of every period its charges bill on. */
  termMonths: number;
  /** The price rise at each renewal, in percent. */
  upliftPercent?: string | undefined;
}

/** Converts `QuoteTerm` values from (`parse`) and to (`serialize`) their JSON form. */
export const QuoteTermSerializer = {
  parse(json: any, path = "$"): QuoteTerm {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "auto_renew",
        "cancellation",
        "notice_days",
        "renewal_months",
        "term_months",
        "uplift_percent",
      ]),
      autoRenew:
        json["auto_renew"] != null
          ? decodeBoolean(json["auto_renew"], path, "auto_renew")
          : undefined,
      cancellation:
        json["cancellation"] != null
          ? TermCancellationSerializer.parse(
              json["cancellation"],
              decodePath(path, "cancellation")
            )
          : undefined,
      noticeDays:
        json["notice_days"] != null
          ? decodeInteger(json["notice_days"], path, "notice_days")
          : undefined,
      renewalMonths:
        json["renewal_months"] != null
          ? decodeInteger(json["renewal_months"], path, "renewal_months")
          : undefined,
      termMonths: decodeInteger(json["term_months"], path, "term_months"),
      upliftPercent:
        json["uplift_percent"] != null
          ? decodeString(json["uplift_percent"], path, "uplift_percent")
          : undefined,
    };
  },

  serialize(value: QuoteTerm): any {
    return {
      ...extraProperties(value, [
        "autoRenew",
        "cancellation",
        "noticeDays",
        "renewalMonths",
        "termMonths",
        "upliftPercent",
      ]),
      auto_renew: value.autoRenew,
      cancellation:
        value.cancellation != null
          ? TermCancellationSerializer.serialize(value.cancellation)
          : undefined,
      notice_days: value.noticeDays,
      renewal_months: value.renewalMonths,
      term_months: value.termMonths,
      uplift_percent: value.upliftPercent,
    };
  },
};
