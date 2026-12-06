// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeDateTime,
  decodeMap,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type CustomerRef, CustomerRefSerializer } from "./customerRef.js";
import { type EntitlementId, EntitlementIdSerializer } from "./entitlementId.js";
import { type FeatureRef, FeatureRefSerializer } from "./featureRef.js";
/**
 * A customer or resource override with an end ends within a week
 * (`entitlement.override_ending_soon`) or has ended (`entitlement.override_ended`), once per end.
 */
export interface OverrideEndingEventData {
  customer: CustomerRef;
  effect: string;
  /** The override, as `/customers/{id}/entitlement-overrides/{id}` names it across its edits. */
  entitlementOverride: EntitlementId;
  feature: FeatureRef;
  reason?: string | undefined;
  /** The stored resource it overrides; absent for the whole customer. */
  resource?: string | undefined;
  validUntil: Date;
  value: { [key: string]: unknown };
}

/** Converts `OverrideEndingEventData` values from (`parse`) and to (`serialize`) their JSON form. */
export const OverrideEndingEventDataSerializer = {
  parse(json: any, path = "$"): OverrideEndingEventData {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "customer",
        "effect",
        "entitlement_override",
        "feature",
        "reason",
        "resource",
        "valid_until",
        "value",
      ]),
      customer: CustomerRefSerializer.parse(
        json["customer"],
        decodePath(path, "customer")
      ),
      effect: decodeString(json["effect"], path, "effect"),
      entitlementOverride: EntitlementIdSerializer.parse(
        json["entitlement_override"],
        decodePath(path, "entitlement_override")
      ),
      feature: FeatureRefSerializer.parse(json["feature"], decodePath(path, "feature")),
      reason:
        json["reason"] != null ? decodeString(json["reason"], path, "reason") : undefined,
      resource:
        json["resource"] != null
          ? decodeString(json["resource"], path, "resource")
          : undefined,
      validUntil: decodeDateTime(json["valid_until"], path, "valid_until"),
      value: decodeMap(json["value"], path, "value", (entry: any) => entry),
    };
  },

  serialize(value: OverrideEndingEventData): any {
    return {
      ...extraProperties(value, [
        "customer",
        "effect",
        "entitlementOverride",
        "feature",
        "reason",
        "resource",
        "validUntil",
        "value",
      ]),
      customer: CustomerRefSerializer.serialize(value.customer),
      effect: value.effect,
      entitlement_override: EntitlementIdSerializer.serialize(value.entitlementOverride),
      feature: FeatureRefSerializer.serialize(value.feature),
      reason: value.reason,
      resource: value.resource,
      valid_until: value.validUntil,
      value: value.value,
    };
  },
};
