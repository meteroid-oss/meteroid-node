// this file is @generated
import { extraProperties } from "../json.js";
import { decodeBoolean, decodeInteger, decodeObject, decodeString } from "../decode.js";
/** How the contract term renews. */
export interface RenewalTerm {
  autoRenew: boolean;
  /** Days before the term's end an opt-out is still taken. */
  noticeDays: number;
  renewalMonths: number;
  /** Percent added at the renewal to each fee priced by one amount. */
  upliftPercent?: string | undefined;
}

/** Converts `RenewalTerm` values from (`parse`) and to (`serialize`) their JSON form. */
export const RenewalTermSerializer = {
  parse(json: any, path = "$"): RenewalTerm {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "auto_renew",
        "notice_days",
        "renewal_months",
        "uplift_percent",
      ]),
      autoRenew: decodeBoolean(json["auto_renew"], path, "auto_renew"),
      noticeDays: decodeInteger(json["notice_days"], path, "notice_days"),
      renewalMonths: decodeInteger(json["renewal_months"], path, "renewal_months"),
      upliftPercent:
        json["uplift_percent"] != null
          ? decodeString(json["uplift_percent"], path, "uplift_percent")
          : undefined,
    };
  },

  serialize(value: RenewalTerm): any {
    return {
      ...extraProperties(value, [
        "autoRenew",
        "noticeDays",
        "renewalMonths",
        "upliftPercent",
      ]),
      auto_renew: value.autoRenew,
      notice_days: value.noticeDays,
      renewal_months: value.renewalMonths,
      uplift_percent: value.upliftPercent,
    };
  },
};
