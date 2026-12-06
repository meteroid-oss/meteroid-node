// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath } from "../decode.js";
import { type CustomerRef, CustomerRefSerializer } from "./customerRef.js";
import {
  type CustomerSignalSummary,
  CustomerSignalSummarySerializer,
} from "./customerSignalSummary.js";
/** A customer's built-in signal raised, escalated or resolved. */
export interface CustomerSignalEventData {
  customer: CustomerRef;
  signal: CustomerSignalSummary;
}

/** Converts `CustomerSignalEventData` values from (`parse`) and to (`serialize`) their JSON form. */
export const CustomerSignalEventDataSerializer = {
  parse(json: any, path = "$"): CustomerSignalEventData {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["customer", "signal"]),
      customer: CustomerRefSerializer.parse(
        json["customer"],
        decodePath(path, "customer")
      ),
      signal: CustomerSignalSummarySerializer.parse(
        json["signal"],
        decodePath(path, "signal")
      ),
    };
  },

  serialize(value: CustomerSignalEventData): any {
    return {
      ...extraProperties(value, ["customer", "signal"]),
      customer: CustomerRefSerializer.serialize(value.customer),
      signal: CustomerSignalSummarySerializer.serialize(value.signal),
    };
  },
};
