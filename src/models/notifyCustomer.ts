// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** An email to the customer: sent only when given. */
export interface NotifyCustomer {
  message: string;
}

/** Converts `NotifyCustomer` values from (`parse`) and to (`serialize`) their JSON form. */
export const NotifyCustomerSerializer = {
  parse(json: any, path = "$"): NotifyCustomer {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["message"]),
      message: decodeString(json["message"], path, "message"),
    };
  },

  serialize(value: NotifyCustomer): any {
    return {
      ...extraProperties(value, ["message"]),
      message: value.message,
    };
  },
};
