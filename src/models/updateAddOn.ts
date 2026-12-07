// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeInteger,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type ChargePrice, ChargePriceSerializer } from "./chargePrice.js";
import { type EntitlementInput, EntitlementInputSerializer } from "./entitlementInput.js";
/** A merge patch. `prices` replaces every price of the charge; how it bills never changes. */
export interface UpdateAddOn {
  /** 4,096 characters at most; `null` clears it. */
  description?: string | null | undefined;
  /**
   * Replaces its rows: one sent the same keeps its id and history, one changed is succeeded,
   * one left out is revoked; `[]` revokes them all.
   */
  entitlements?: EntitlementInput[] | null | undefined;
  /** How many a subscription may hold, 1 or more; `null`: no limit. */
  maxInstances?: number | null | undefined;
  /** 1 to 255 characters; it cannot be cleared. */
  name?: string | null | undefined;
  /**
   * Replaces every price of the charge: one per currency and cadence, each `*`. Prices
   * billing the add-on another way than it bills are refused (`not_expressible`).
   */
  prices?: ChargePrice[] | null | undefined;
  /** Customers may add it themselves (portal, checkout). */
  selfServiceable?: boolean | null | undefined;
}

/** Converts `UpdateAddOn` values from (`parse`) and to (`serialize`) their JSON form. */
export const UpdateAddOnSerializer = {
  parse(json: any, path = "$"): UpdateAddOn {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "description",
        "entitlements",
        "max_instances",
        "name",
        "prices",
        "self_serviceable",
      ]),
      description:
        json["description"] != null
          ? decodeString(json["description"], path, "description")
          : json["description"],
      entitlements:
        json["entitlements"] != null
          ? decodeList(
              json["entitlements"],
              path,
              "entitlements",
              (item: any, p: string, i: number) =>
                EntitlementInputSerializer.parse(item, decodePath(p, i))
            )
          : json["entitlements"],
      maxInstances:
        json["max_instances"] != null
          ? decodeInteger(json["max_instances"], path, "max_instances")
          : json["max_instances"],
      name:
        json["name"] != null ? decodeString(json["name"], path, "name") : json["name"],
      prices:
        json["prices"] != null
          ? decodeList(
              json["prices"],
              path,
              "prices",
              (item: any, p: string, i: number) =>
                ChargePriceSerializer.parse(item, decodePath(p, i))
            )
          : json["prices"],
      selfServiceable:
        json["self_serviceable"] != null
          ? decodeBoolean(json["self_serviceable"], path, "self_serviceable")
          : json["self_serviceable"],
    };
  },

  serialize(value: UpdateAddOn): any {
    return {
      ...extraProperties(value, [
        "description",
        "entitlements",
        "maxInstances",
        "name",
        "prices",
        "selfServiceable",
      ]),
      description: value.description,
      entitlements:
        value.entitlements != null
          ? value.entitlements.map((item: any) =>
              EntitlementInputSerializer.serialize(item)
            )
          : value.entitlements,
      max_instances: value.maxInstances,
      name: value.name,
      prices:
        value.prices != null
          ? value.prices.map((item: any) => ChargePriceSerializer.serialize(item))
          : value.prices,
      self_serviceable: value.selfServiceable,
    };
  },
};
