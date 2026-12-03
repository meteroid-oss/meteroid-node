// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeInteger,
  decodeList,
  decodeMap,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type DiscardReason, DiscardReasonSerializer } from "./discardReason.js";
import {
  type EntitlementEffect,
  EntitlementEffectSerializer,
} from "./entitlementEffect.js";
import { type EntitlementId, EntitlementIdSerializer } from "./entitlementId.js";
import { type EntitlementTier, EntitlementTierSerializer } from "./entitlementTier.js";
import { type EntitlementValue, EntitlementValueSerializer } from "./entitlementValue.js";
/** One row's part in a level's value. */
export interface EntitlementContribution {
  condition?: { [key: string]: string[] } | null | undefined;
  discarded?: (DiscardReason | (string & {})) | null | undefined;
  effect: EntitlementEffect | (string & {});
  entitlementId: EntitlementId;
  policyOverride: boolean;
  quantity: number;
  /** The value after this row; absent when it was discarded. */
  running?: EntitlementValue | null | undefined;
  /** The entity holding the row, as `<type>:<id>`. */
  source: string;
  sourceName?: string | null | undefined;
  tier: EntitlementTier | (string & {});
  /** A limit counted per unit of a managed quantity: the units held, which multiply `value`. */
  units?: number | null | undefined;
  value: EntitlementValue;
}

/** Converts `EntitlementContribution` values from (`parse`) and to (`serialize`) their JSON form. */
export const EntitlementContributionSerializer = {
  parse(json: any, path = "$"): EntitlementContribution {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "condition",
        "discarded",
        "effect",
        "entitlement_id",
        "policy_override",
        "quantity",
        "running",
        "source",
        "source_name",
        "tier",
        "units",
        "value",
      ]),
      condition:
        json["condition"] != null
          ? decodeMap(
              json["condition"],
              path,
              "condition",
              (entry: any, p: string, key: string) =>
                decodeList(entry, p, key, (item: any, p: string, i: number) =>
                  decodeString(item, p, i)
                )
            )
          : json["condition"],
      discarded:
        json["discarded"] != null
          ? DiscardReasonSerializer.parse(
              json["discarded"],
              decodePath(path, "discarded")
            )
          : json["discarded"],
      effect: EntitlementEffectSerializer.parse(
        json["effect"],
        decodePath(path, "effect")
      ),
      entitlementId: EntitlementIdSerializer.parse(
        json["entitlement_id"],
        decodePath(path, "entitlement_id")
      ),
      policyOverride: decodeBoolean(json["policy_override"], path, "policy_override"),
      quantity: decodeInteger(json["quantity"], path, "quantity"),
      running:
        json["running"] != null
          ? EntitlementValueSerializer.parse(json["running"], decodePath(path, "running"))
          : json["running"],
      source: decodeString(json["source"], path, "source"),
      sourceName:
        json["source_name"] != null
          ? decodeString(json["source_name"], path, "source_name")
          : json["source_name"],
      tier: EntitlementTierSerializer.parse(json["tier"], decodePath(path, "tier")),
      units:
        json["units"] != null
          ? decodeInteger(json["units"], path, "units")
          : json["units"],
      value: EntitlementValueSerializer.parse(json["value"], decodePath(path, "value")),
    };
  },

  serialize(value: EntitlementContribution): any {
    return {
      ...extraProperties(value, [
        "condition",
        "discarded",
        "effect",
        "entitlementId",
        "policyOverride",
        "quantity",
        "running",
        "source",
        "sourceName",
        "tier",
        "units",
        "value",
      ]),
      condition: value.condition,
      discarded:
        value.discarded != null
          ? DiscardReasonSerializer.serialize(value.discarded)
          : value.discarded,
      effect: EntitlementEffectSerializer.serialize(value.effect),
      entitlement_id: EntitlementIdSerializer.serialize(value.entitlementId),
      policy_override: value.policyOverride,
      quantity: value.quantity,
      running:
        value.running != null
          ? EntitlementValueSerializer.serialize(value.running)
          : value.running,
      source: value.source,
      source_name: value.sourceName,
      tier: EntitlementTierSerializer.serialize(value.tier),
      units: value.units,
      value: EntitlementValueSerializer.serialize(value.value),
    };
  },
};
