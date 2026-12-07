// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath, decodeString } from "../decode.js";
import {
  type FeatureRequestGrantInput,
  FeatureRequestGrantInputSerializer,
} from "./featureRequestGrantInput.js";
import { type NotifyCustomer, NotifyCustomerSerializer } from "./notifyCustomer.js";

export interface AcceptFeatureRequest {
  /**
   * The overrides to grant. Left out, every feature as asked (a plan, an add-on or a product
   * asked for is handled outside the request); `[]` grants none (an upgrade answers it).
   */
  grants?: FeatureRequestGrantInput[] | null | undefined;
  /** An internal note, never shown to the customer. */
  note?: string | null | undefined;
  notifyCustomer?: NotifyCustomer | null | undefined;
}

/** Converts `AcceptFeatureRequest` values from (`parse`) and to (`serialize`) their JSON form. */
export const AcceptFeatureRequestSerializer = {
  parse(json: any, path = "$"): AcceptFeatureRequest {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["grants", "note", "notify_customer"]),
      grants:
        json["grants"] != null
          ? decodeList(
              json["grants"],
              path,
              "grants",
              (item: any, p: string, i: number) =>
                FeatureRequestGrantInputSerializer.parse(item, decodePath(p, i))
            )
          : json["grants"],
      note:
        json["note"] != null ? decodeString(json["note"], path, "note") : json["note"],
      notifyCustomer:
        json["notify_customer"] != null
          ? NotifyCustomerSerializer.parse(
              json["notify_customer"],
              decodePath(path, "notify_customer")
            )
          : json["notify_customer"],
    };
  },

  serialize(value: AcceptFeatureRequest): any {
    return {
      ...extraProperties(value, ["grants", "note", "notifyCustomer"]),
      grants:
        value.grants != null
          ? value.grants.map((item: any) =>
              FeatureRequestGrantInputSerializer.serialize(item)
            )
          : value.grants,
      note: value.note,
      notify_customer:
        value.notifyCustomer != null
          ? NotifyCustomerSerializer.serialize(value.notifyCustomer)
          : value.notifyCustomer,
    };
  },
};
