// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type OAuthApp, OAuthAppSerializer } from "./oAuthApp.js";
/** A page of `OAuthApp` items, by cursor: pass `next_cursor` as `after` for the next. */
export interface OAuthAppList {
  /** The items of the page, in the list's order. */
  data: OAuthApp[];
  /** Whether another page follows: `next_cursor` is set when it does. */
  hasMore: boolean;
  /** Pass it as `after` for the next page; null on the last. */
  nextCursor: string | null;
}

/** Converts `OAuthAppList` values from (`parse`) and to (`serialize`) their JSON form. */
export const OAuthAppListSerializer = {
  parse(json: any, path = "$"): OAuthAppList {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["data", "has_more", "next_cursor"]),
      data: decodeList(json["data"], path, "data", (item: any, p: string, i: number) =>
        OAuthAppSerializer.parse(item, decodePath(p, i))
      ),
      hasMore: decodeBoolean(json["has_more"], path, "has_more"),
      nextCursor:
        json["next_cursor"] != null
          ? decodeString(json["next_cursor"], path, "next_cursor")
          : json["next_cursor"],
    };
  },

  serialize(value: OAuthAppList): any {
    return {
      ...extraProperties(value, ["data", "hasMore", "nextCursor"]),
      data: value.data.map((item: any) => OAuthAppSerializer.serialize(item)),
      has_more: value.hasMore,
      next_cursor: value.nextCursor,
    };
  },
};
