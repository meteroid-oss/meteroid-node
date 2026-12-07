// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath } from "../decode.js";
import { type Duration, DurationSerializer } from "./duration.js";
import { type OfferGrantFrom, OfferGrantFromSerializer } from "./offerGrantFrom.js";
/**
 * When a grant applies on a subscription: from `from`, for `duration`. `invoices` is how the
 * grants of coupons made before durations in months read.
 */
export interface OfferGrantWindow {
  duration: Duration;
  from: OfferGrantFrom;
}

/** Converts `OfferGrantWindow` values from (`parse`) and to (`serialize`) their JSON form. */
export const OfferGrantWindowSerializer = {
  parse(json: any, path = "$"): OfferGrantWindow {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["duration", "from"]),
      duration: DurationSerializer.parse(json["duration"], decodePath(path, "duration")),
      from: OfferGrantFromSerializer.parse(json["from"], decodePath(path, "from")),
    };
  },

  serialize(value: OfferGrantWindow): any {
    return {
      ...extraProperties(value, ["duration", "from"]),
      duration: DurationSerializer.serialize(value.duration),
      from: OfferGrantFromSerializer.serialize(value.from),
    };
  },
};
