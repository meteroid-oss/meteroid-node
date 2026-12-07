// this file is @generated
import { decodeString } from "../decode.js";

export const IngestSegmentEventsCustomer = {
  Group: "group",
  User: "user",
} as const;
export type IngestSegmentEventsCustomer =
  (typeof IngestSegmentEventsCustomer)[keyof typeof IngestSegmentEventsCustomer];

/** Converts `IngestSegmentEventsCustomer` values from (`parse`) and to (`serialize`) their JSON form. */
export const IngestSegmentEventsCustomerSerializer = {
  parse(json: any, path = "$"): IngestSegmentEventsCustomer {
    return decodeString(json, path) as IngestSegmentEventsCustomer;
  },

  serialize(value: IngestSegmentEventsCustomer | (string & {})): any {
    return value;
  },
};
