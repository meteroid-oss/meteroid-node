// this file is @generated
import { extraProperties } from "../json.js";
import { decodeBoolean, decodeObject, decodePath, decodeString } from "../decode.js";
import { type PriceLineChange, PriceLineChangeSerializer } from "./priceLineChange.js";
/** One of a subscription's prices, before and after a rollout's change. */
export interface PriceChangeLine {
  change: PriceLineChange | (string & {});
  /**
   * The one amount it is priced by, in the currency's major unit; absent for tiers or packages,
   * for a price added (`current`) or removed (`new`).
   */
  current?: string | null | undefined;
  name: string;
  new?: string | null | undefined;
  /** Billed by usage: its rate changes, the period amounts do not show it. */
  usage: boolean;
}

/** Converts `PriceChangeLine` values from (`parse`) and to (`serialize`) their JSON form. */
export const PriceChangeLineSerializer = {
  parse(json: any, path = "$"): PriceChangeLine {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["change", "current", "name", "new", "usage"]),
      change: PriceLineChangeSerializer.parse(json["change"], decodePath(path, "change")),
      current:
        json["current"] != null
          ? decodeString(json["current"], path, "current")
          : json["current"],
      name: decodeString(json["name"], path, "name"),
      new: json["new"] != null ? decodeString(json["new"], path, "new") : json["new"],
      usage: decodeBoolean(json["usage"], path, "usage"),
    };
  },

  serialize(value: PriceChangeLine): any {
    return {
      ...extraProperties(value, ["change", "current", "name", "new", "usage"]),
      change: PriceLineChangeSerializer.serialize(value.change),
      current: value.current,
      name: value.name,
      new: value.new,
      usage: value.usage,
    };
  },
};
