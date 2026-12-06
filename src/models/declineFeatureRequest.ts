// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type NotifyCustomer, NotifyCustomerSerializer } from "./notifyCustomer.js";

export interface DeclineFeatureRequest {
  /** An internal note, never shown to the customer. */
  note?: string | null | undefined;
  notifyCustomer?: NotifyCustomer | null | undefined;
}

/** Converts `DeclineFeatureRequest` values from (`parse`) and to (`serialize`) their JSON form. */
export const DeclineFeatureRequestSerializer = {
  parse(json: any, path = "$"): DeclineFeatureRequest {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["note", "notify_customer"]),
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

  serialize(value: DeclineFeatureRequest): any {
    return {
      ...extraProperties(value, ["note", "notifyCustomer"]),
      note: value.note,
      notify_customer:
        value.notifyCustomer != null
          ? NotifyCustomerSerializer.serialize(value.notifyCustomer)
          : value.notifyCustomer,
    };
  },
};
