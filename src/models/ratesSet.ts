// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodePath } from "../decode.js";
import { type RateCard, RateCardSerializer } from "./rateCard.js";
/** What a batch of rates did, and the card as of its day. */
export interface RatesSet {
  /** Rates added. */
  inserted: number;
  /** The card as of the batch's day. */
  rateCard: RateCard;
  /** Keys removed. */
  removed: number;
  /** Scheduled rates the batch replaced or withdrew. */
  replaced: number;
  /** Rates already in force, or already there: left as they were. */
  unchanged: number;
}

/** Converts `RatesSet` values from (`parse`) and to (`serialize`) their JSON form. */
export const RatesSetSerializer = {
  parse(json: any, path = "$"): RatesSet {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "inserted",
        "rate_card",
        "removed",
        "replaced",
        "unchanged",
      ]),
      inserted: decodeInteger(json["inserted"], path, "inserted"),
      rateCard: RateCardSerializer.parse(
        json["rate_card"],
        decodePath(path, "rate_card")
      ),
      removed: decodeInteger(json["removed"], path, "removed"),
      replaced: decodeInteger(json["replaced"], path, "replaced"),
      unchanged: decodeInteger(json["unchanged"], path, "unchanged"),
    };
  },

  serialize(value: RatesSet): any {
    return {
      ...extraProperties(value, [
        "inserted",
        "rateCard",
        "removed",
        "replaced",
        "unchanged",
      ]),
      inserted: value.inserted,
      rate_card: RateCardSerializer.serialize(value.rateCard),
      removed: value.removed,
      replaced: value.replaced,
      unchanged: value.unchanged,
    };
  },
};
