// this file is @generated
import { extraProperties, pickProperties } from "../json.js";
import { decodeList, decodeObject, decodeString } from "../decode.js";
import {
  type CustomerEntitlement,
  CustomerEntitlementSerializer,
} from "./customerEntitlement.js";
/** One feature as the customer may use it, read alone. */
export interface CustomerEntitlementRead extends CustomerEntitlement {
  /** `usage_unavailable`: a level's usage could not be read, its `used` is absent. */
  warnings: string[];
}

/** Converts `CustomerEntitlementRead` values from (`parse`) and to (`serialize`) their JSON form. */
export const CustomerEntitlementReadSerializer = {
  parse(json: any, path = "$"): CustomerEntitlementRead {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "warnings",
        "applies_per",
        "custom_properties",
        "feature",
        "included_by",
        "levels",
        "name",
        "product",
        "type",
        "unit",
        "value",
      ]),
      ...pickProperties(CustomerEntitlementSerializer.parse(json, path), [
        "appliesPer",
        "customProperties",
        "feature",
        "includedBy",
        "levels",
        "name",
        "product",
        "type",
        "unit",
        "value",
      ]),
      warnings: decodeList(
        json["warnings"],
        path,
        "warnings",
        (item: any, p: string, i: number) => decodeString(item, p, i)
      ),
    };
  },

  serialize(value: CustomerEntitlementRead): any {
    return {
      ...extraProperties(value, [
        "warnings",
        "appliesPer",
        "customProperties",
        "feature",
        "includedBy",
        "levels",
        "name",
        "product",
        "type",
        "unit",
        "value",
      ]),
      ...pickProperties(CustomerEntitlementSerializer.serialize(value), [
        "applies_per",
        "custom_properties",
        "feature",
        "included_by",
        "levels",
        "name",
        "product",
        "type",
        "unit",
        "value",
      ]),
      warnings: value.warnings,
    };
  },
};
