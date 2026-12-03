// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath, decodeString } from "../decode.js";
import {
  type EffectiveEntitlement,
  EffectiveEntitlementSerializer,
} from "./effectiveEntitlement.js";

export interface EffectiveEntitlementListResponse {
  data: EffectiveEntitlement[];
  /**
   * New: `usage_unavailable` when metering could not answer for an entitlement's usage, whose
   * `consumed` is then absent.
   */
  warnings: string[];
}

/** Converts `EffectiveEntitlementListResponse` values from (`parse`) and to (`serialize`) their JSON form. */
export const EffectiveEntitlementListResponseSerializer = {
  parse(json: any, path = "$"): EffectiveEntitlementListResponse {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["data", "warnings"]),
      data: decodeList(json["data"], path, "data", (item: any, p: string, i: number) =>
        EffectiveEntitlementSerializer.parse(item, decodePath(p, i))
      ),
      warnings: decodeList(
        json["warnings"],
        path,
        "warnings",
        (item: any, p: string, i: number) => decodeString(item, p, i)
      ),
    };
  },

  serialize(value: EffectiveEntitlementListResponse): any {
    return {
      ...extraProperties(value, ["data", "warnings"]),
      data: value.data.map((item: any) => EffectiveEntitlementSerializer.serialize(item)),
      warnings: value.warnings,
    };
  },
};
