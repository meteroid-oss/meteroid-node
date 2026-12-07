// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type AdoptionAccount, AdoptionAccountSerializer } from "./adoptionAccount.js";
/** A page of `AdoptionAccount` items, by cursor: pass `next_cursor` as `after` for the next. */
export interface AdoptionAccountList {
  /** The items of the page, in the list's order. */
  data: AdoptionAccount[];
  /** Whether another page follows: `next_cursor` is set when it does. */
  hasMore: boolean;
  /** Pass it as `after` for the next page; null on the last. */
  nextCursor: string | null;
}

/** Converts `AdoptionAccountList` values from (`parse`) and to (`serialize`) their JSON form. */
export const AdoptionAccountListSerializer = {
  parse(json: any, path = "$"): AdoptionAccountList {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["data", "has_more", "next_cursor"]),
      data: decodeList(json["data"], path, "data", (item: any, p: string, i: number) =>
        AdoptionAccountSerializer.parse(item, decodePath(p, i))
      ),
      hasMore: decodeBoolean(json["has_more"], path, "has_more"),
      nextCursor:
        json["next_cursor"] != null
          ? decodeString(json["next_cursor"], path, "next_cursor")
          : json["next_cursor"],
    };
  },

  serialize(value: AdoptionAccountList): any {
    return {
      ...extraProperties(value, ["data", "hasMore", "nextCursor"]),
      data: value.data.map((item: any) => AdoptionAccountSerializer.serialize(item)),
      has_more: value.hasMore,
      next_cursor: value.nextCursor,
    };
  },
};
