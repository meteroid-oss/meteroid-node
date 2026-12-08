// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeDateTime,
  decodeList,
  decodeMap,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type EntitlementValue, EntitlementValueSerializer } from "./entitlementValue.js";
import { type Policy, PolicySerializer } from "./policy.js";
/**
 * A merge patch of a plan's row: a field left out is unchanged, `null` clears it (except
 * `value`, which cannot be cleared). The feature and the level are fixed: revoke the row and
 * create another to change them.
 */
export interface UpdatePlanEntitlement {
  condition?: { [key: string]: string[] } | null | undefined;
  policy?: Policy | null | undefined;
  reason?: string | null | undefined;
  validFrom?: Date | null | undefined;
  validUntil?: Date | null | undefined;
  value?: EntitlementValue | null | undefined;
}

/** Converts `UpdatePlanEntitlement` values from (`parse`) and to (`serialize`) their JSON form. */
export const UpdatePlanEntitlementSerializer = {
  parse(json: any, path = "$"): UpdatePlanEntitlement {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "condition",
        "policy",
        "reason",
        "valid_from",
        "valid_until",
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
      policy:
        json["policy"] != null
          ? PolicySerializer.parse(json["policy"], decodePath(path, "policy"))
          : json["policy"],
      reason:
        json["reason"] != null
          ? decodeString(json["reason"], path, "reason")
          : json["reason"],
      validFrom:
        json["valid_from"] != null
          ? decodeDateTime(json["valid_from"], path, "valid_from")
          : json["valid_from"],
      validUntil:
        json["valid_until"] != null
          ? decodeDateTime(json["valid_until"], path, "valid_until")
          : json["valid_until"],
      value:
        json["value"] != null
          ? EntitlementValueSerializer.parse(json["value"], decodePath(path, "value"))
          : json["value"],
    };
  },

  serialize(value: UpdatePlanEntitlement): any {
    return {
      ...extraProperties(value, [
        "condition",
        "policy",
        "reason",
        "validFrom",
        "validUntil",
        "value",
      ]),
      condition: value.condition,
      policy:
        value.policy != null ? PolicySerializer.serialize(value.policy) : value.policy,
      reason: value.reason,
      valid_from: value.validFrom,
      valid_until: value.validUntil,
      value:
        value.value != null
          ? EntitlementValueSerializer.serialize(value.value)
          : value.value,
    };
  },
};
