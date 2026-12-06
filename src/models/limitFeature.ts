// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type LimitCountedBy, LimitCountedBySerializer } from "./limitCountedBy.js";
import { type Policy, PolicySerializer } from "./policy.js";
/** A limit on usage. */
export interface LimitFeature {
  countedBy: LimitCountedBy;
  /** `credits` only: the credit unit whose balance is the limit, by code (id or code on input). */
  creditUnit?: string | undefined;
  /** `events` only: the metric counted, by code (id or code on input). */
  metric?: string | undefined;
  /**
   * A managed quantity, by code (id or code on input): the limit is then per unit a
   * subscription holds ("5 projects per seat"), as an add-on's rows count per instance.
   */
  perUnitOf?: string | undefined;
  /**
   * Always read; on create, left out: `{resets: billing_cycle, at_limit: deny}` from events,
   * `{resets: never, at_limit: deny_new}` by the app and from credits (`allow_and_bill` from
   * credits outside the Enterprise edition). From credits, `at_limit` is `deny_new` (deny
   * access at zero, Enterprise edition: `credit_deny_needs_enterprise` otherwise) or
   * `allow_and_bill` (allow overage: usage priced in the unit is invoiced past zero); the
   * features counted from one credit unit make the same choice (`credit_rule_disagreement`
   * otherwise).
   */
  policy?: Policy | undefined;
  /** `limit`: names this variant of `FeatureType`. */
  type: "limit";
}

/** Converts `LimitFeature` values from (`parse`) and to (`serialize`) their JSON form. */
export const LimitFeatureSerializer = {
  parse(json: any, path = "$"): LimitFeature {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "counted_by",
        "credit_unit",
        "metric",
        "per_unit_of",
        "policy",
        "type",
      ]),
      countedBy: LimitCountedBySerializer.parse(
        json["counted_by"],
        decodePath(path, "counted_by")
      ),
      creditUnit:
        json["credit_unit"] != null
          ? decodeString(json["credit_unit"], path, "credit_unit")
          : undefined,
      metric:
        json["metric"] != null ? decodeString(json["metric"], path, "metric") : undefined,
      perUnitOf:
        json["per_unit_of"] != null
          ? decodeString(json["per_unit_of"], path, "per_unit_of")
          : undefined,
      policy:
        json["policy"] != null
          ? PolicySerializer.parse(json["policy"], decodePath(path, "policy"))
          : undefined,
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "limit")
          : "limit",
    };
  },

  serialize(value: LimitFeature): any {
    return {
      ...extraProperties(value, [
        "countedBy",
        "creditUnit",
        "metric",
        "perUnitOf",
        "policy",
        "type",
      ]),
      counted_by: LimitCountedBySerializer.serialize(value.countedBy),
      credit_unit: value.creditUnit,
      metric: value.metric,
      per_unit_of: value.perUnitOf,
      policy: value.policy != null ? PolicySerializer.serialize(value.policy) : undefined,
      type: value.type ?? "limit",
    };
  },
};
