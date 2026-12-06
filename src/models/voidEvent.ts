// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** The event to void, by its customer. */
export interface VoidEvent {
  /** The event's customer: its Meteroid id or its external id. */
  customer: string;
}

/** Converts `VoidEvent` values from (`parse`) and to (`serialize`) their JSON form. */
export const VoidEventSerializer = {
  parse(json: any, path = "$"): VoidEvent {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["customer"]),
      customer: decodeString(json["customer"], path, "customer"),
    };
  },

  serialize(value: VoidEvent): any {
    return {
      ...extraProperties(value, ["customer"]),
      customer: value.customer,
    };
  },
};
