// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath } from "../decode.js";
import {
  type SubscriptionEntitlement,
  SubscriptionEntitlementSerializer,
} from "./subscriptionEntitlement.js";
/** A subscription's entitlements, one per feature and level: not paged. */
export interface SubscriptionEntitlementList {
  data: SubscriptionEntitlement[];
}

/** Converts `SubscriptionEntitlementList` values from (`parse`) and to (`serialize`) their JSON form. */
export const SubscriptionEntitlementListSerializer = {
  parse(json: any, path = "$"): SubscriptionEntitlementList {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["data"]),
      data: decodeList(json["data"], path, "data", (item: any, p: string, i: number) =>
        SubscriptionEntitlementSerializer.parse(item, decodePath(p, i))
      ),
    };
  },

  serialize(value: SubscriptionEntitlementList): any {
    return {
      ...extraProperties(value, ["data"]),
      data: value.data.map((item: any) =>
        SubscriptionEntitlementSerializer.serialize(item)
      ),
    };
  },
};
