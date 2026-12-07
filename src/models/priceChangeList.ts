// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath } from "../decode.js";
import { type PriceChange, PriceChangeSerializer } from "./priceChange.js";
/** The price changes rollouts wrote on a subscription, still ahead, by date. */
export interface PriceChangeList {
  data: PriceChange[];
}

/** Converts `PriceChangeList` values from (`parse`) and to (`serialize`) their JSON form. */
export const PriceChangeListSerializer = {
  parse(json: any, path = "$"): PriceChangeList {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["data"]),
      data: decodeList(json["data"], path, "data", (item: any, p: string, i: number) =>
        PriceChangeSerializer.parse(item, decodePath(p, i))
      ),
    };
  },

  serialize(value: PriceChangeList): any {
    return {
      ...extraProperties(value, ["data"]),
      data: value.data.map((item: any) => PriceChangeSerializer.serialize(item)),
    };
  },
};
