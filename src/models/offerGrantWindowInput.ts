// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath } from "../decode.js";
import { type DurationInput, DurationInputSerializer } from "./durationInput.js";
import { type OfferGrantFrom, OfferGrantFromSerializer } from "./offerGrantFrom.js";
/**
 * When a grant applies, as written. A discount counts from `billing_start`, for `months` or
 * `forever`; credit from either, for `days`, `months` or `forever`; an entitlement from either,
 * for any duration; an add-on from `start`, `until_billing_starts` or for `months`.
 */
export interface OfferGrantWindowInput {
  duration: DurationInput;
  from: OfferGrantFrom;
}

/** Converts `OfferGrantWindowInput` values from (`parse`) and to (`serialize`) their JSON form. */
export const OfferGrantWindowInputSerializer = {
  parse(json: any, path = "$"): OfferGrantWindowInput {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["duration", "from"]),
      duration: DurationInputSerializer.parse(
        json["duration"],
        decodePath(path, "duration")
      ),
      from: OfferGrantFromSerializer.parse(json["from"], decodePath(path, "from")),
    };
  },

  serialize(value: OfferGrantWindowInput): any {
    return {
      ...extraProperties(value, ["duration", "from"]),
      duration: DurationInputSerializer.serialize(value.duration),
      from: OfferGrantFromSerializer.serialize(value.from),
    };
  },
};
