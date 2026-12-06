// this file is @generated
import { decodeString } from "../decode.js";
/** How long a cost bucket is: an hour, a day or a calendar month, cut at UTC boundaries. */
export const Granularity = {
  Hour: "hour",
  Day: "day",
  Month: "month",
} as const;
export type Granularity = (typeof Granularity)[keyof typeof Granularity] | (string & {});

/** Converts `Granularity` values from (`parse`) and to (`serialize`) their JSON form. */
export const GranularitySerializer = {
  parse(json: any, path = "$"): Granularity {
    return decodeString(json, path);
  },

  serialize(value: Granularity): any {
    return value;
  },
};
