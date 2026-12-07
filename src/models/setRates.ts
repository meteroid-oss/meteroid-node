// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath, decodeString } from "../decode.js";
import { type RateInput, RateInputSerializer } from "./rateInput.js";
import { type RateRemoval, RateRemovalSerializer } from "./rateRemoval.js";
/**
 * Rates set and keys removed together, all from one day (today when left out). Keys not
 * listed keep their rates; a repeated batch changes nothing.
 */
export interface SetRates {
  /**
   * The day the whole batch takes effect; today when left out. Only a key's first rate in a
   * currency may start on a past day.
   */
  effectiveFrom?: string | null | undefined;
  /** Rates to set, 5,000 at most. */
  rates?: RateInput[] | undefined;
  /** Keys to remove, 5,000 at most. */
  remove?: RateRemoval[] | undefined;
}

/** Converts `SetRates` values from (`parse`) and to (`serialize`) their JSON form. */
export const SetRatesSerializer = {
  parse(json: any, path = "$"): SetRates {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["effective_from", "rates", "remove"]),
      effectiveFrom:
        json["effective_from"] != null
          ? decodeString(json["effective_from"], path, "effective_from")
          : json["effective_from"],
      rates:
        json["rates"] != null
          ? decodeList(json["rates"], path, "rates", (item: any, p: string, i: number) =>
              RateInputSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      remove:
        json["remove"] != null
          ? decodeList(
              json["remove"],
              path,
              "remove",
              (item: any, p: string, i: number) =>
                RateRemovalSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
    };
  },

  serialize(value: SetRates): any {
    return {
      ...extraProperties(value, ["effectiveFrom", "rates", "remove"]),
      effective_from: value.effectiveFrom,
      rates:
        value.rates != null
          ? value.rates.map((item: any) => RateInputSerializer.serialize(item))
          : undefined,
      remove:
        value.remove != null
          ? value.remove.map((item: any) => RateRemovalSerializer.serialize(item))
          : undefined,
    };
  },
};
