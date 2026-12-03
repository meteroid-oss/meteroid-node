// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeList, decodeObject, decodePath } from "../decode.js";
import { type PolicyAtLimit, PolicyAtLimitSerializer } from "./policyAtLimit.js";
import { type PolicyPeriod, PolicyPeriodSerializer } from "./policyPeriod.js";
import { type PolicyResets, PolicyResetsSerializer } from "./policyResets.js";
/** A limit's policy. A limit counted by your app never resets and is `DENY_NEW`. */
export interface FeaturePolicy {
  atLimit: PolicyAtLimit;
  gracePct?: number | undefined;
  /** `CALENDAR`, `FIXED` and `SLIDING` only. */
  period?: PolicyPeriod | null | undefined;
  resets: PolicyResets;
  /** Percents of the limit at which an alert is sent, ascending. */
  thresholds?: number[] | undefined;
}

/** Converts `FeaturePolicy` values from (`parse`) and to (`serialize`) their JSON form. */
export const FeaturePolicySerializer = {
  parse(json: any, path = "$"): FeaturePolicy {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "at_limit",
        "grace_pct",
        "period",
        "resets",
        "thresholds",
      ]),
      atLimit: PolicyAtLimitSerializer.parse(
        json["at_limit"],
        decodePath(path, "at_limit")
      ),
      gracePct:
        json["grace_pct"] != null
          ? decodeInteger(json["grace_pct"], path, "grace_pct")
          : undefined,
      period:
        json["period"] != null
          ? PolicyPeriodSerializer.parse(json["period"], decodePath(path, "period"))
          : json["period"],
      resets: PolicyResetsSerializer.parse(json["resets"], decodePath(path, "resets")),
      thresholds:
        json["thresholds"] != null
          ? decodeList(
              json["thresholds"],
              path,
              "thresholds",
              (item: any, p: string, i: number) => decodeInteger(item, p, i)
            )
          : undefined,
    };
  },

  serialize(value: FeaturePolicy): any {
    return {
      ...extraProperties(value, [
        "atLimit",
        "gracePct",
        "period",
        "resets",
        "thresholds",
      ]),
      at_limit: PolicyAtLimitSerializer.serialize(value.atLimit),
      grace_pct: value.gracePct,
      period:
        value.period != null
          ? PolicyPeriodSerializer.serialize(value.period)
          : value.period,
      resets: PolicyResetsSerializer.serialize(value.resets),
      thresholds: value.thresholds,
    };
  },
};
