// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodePath, decodeString } from "../decode.js";
import { type QuoteTrialAtEnd, QuoteTrialAtEndSerializer } from "./quoteTrialAtEnd.js";
/**
 * The trial the subscription starts with: `days` free, with the features of `features_of`
 * (a plan, by code or id) when named.
 */
export interface QuoteTrial {
  /** What its end does; `convert` when left out. */
  atEnd?: QuoteTrialAtEnd | undefined;
  /** 1 to 3650. */
  days: number;
  featuresOf?: string | undefined;
}

/** Converts `QuoteTrial` values from (`parse`) and to (`serialize`) their JSON form. */
export const QuoteTrialSerializer = {
  parse(json: any, path = "$"): QuoteTrial {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["at_end", "days", "features_of"]),
      atEnd:
        json["at_end"] != null
          ? QuoteTrialAtEndSerializer.parse(json["at_end"], decodePath(path, "at_end"))
          : undefined,
      days: decodeInteger(json["days"], path, "days"),
      featuresOf:
        json["features_of"] != null
          ? decodeString(json["features_of"], path, "features_of")
          : undefined,
    };
  },

  serialize(value: QuoteTrial): any {
    return {
      ...extraProperties(value, ["atEnd", "days", "featuresOf"]),
      at_end:
        value.atEnd != null
          ? QuoteTrialAtEndSerializer.serialize(value.atEnd)
          : undefined,
      days: value.days,
      features_of: value.featuresOf,
    };
  },
};
