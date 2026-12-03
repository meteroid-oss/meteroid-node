// this file is @generated
import { extraProperties } from "../json.js";
import { decodeDateTime, decodeInteger, decodeObject, decodeString } from "../decode.js";
/** A limit counted by your app, per path: the exact count, the last set, and the adds since. */
export interface AppCountExplain {
  addsSince: number;
  addsSum: string;
  count: string;
  lastAddAt?: Date | null | undefined;
  lastSetAt?: Date | null | undefined;
  lastSetKey?: string | null | undefined;
  lastSetValue?: string | null | undefined;
  path: string;
}

/** Converts `AppCountExplain` values from (`parse`) and to (`serialize`) their JSON form. */
export const AppCountExplainSerializer = {
  parse(json: any, path = "$"): AppCountExplain {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "adds_since",
        "adds_sum",
        "count",
        "last_add_at",
        "last_set_at",
        "last_set_key",
        "last_set_value",
        "path",
      ]),
      addsSince: decodeInteger(json["adds_since"], path, "adds_since"),
      addsSum: decodeString(json["adds_sum"], path, "adds_sum"),
      count: decodeString(json["count"], path, "count"),
      lastAddAt:
        json["last_add_at"] != null
          ? decodeDateTime(json["last_add_at"], path, "last_add_at")
          : json["last_add_at"],
      lastSetAt:
        json["last_set_at"] != null
          ? decodeDateTime(json["last_set_at"], path, "last_set_at")
          : json["last_set_at"],
      lastSetKey:
        json["last_set_key"] != null
          ? decodeString(json["last_set_key"], path, "last_set_key")
          : json["last_set_key"],
      lastSetValue:
        json["last_set_value"] != null
          ? decodeString(json["last_set_value"], path, "last_set_value")
          : json["last_set_value"],
      path: decodeString(json["path"], path, "path"),
    };
  },

  serialize(value: AppCountExplain): any {
    return {
      ...extraProperties(value, [
        "addsSince",
        "addsSum",
        "count",
        "lastAddAt",
        "lastSetAt",
        "lastSetKey",
        "lastSetValue",
        "path",
      ]),
      adds_since: value.addsSince,
      adds_sum: value.addsSum,
      count: value.count,
      last_add_at: value.lastAddAt,
      last_set_at: value.lastSetAt,
      last_set_key: value.lastSetKey,
      last_set_value: value.lastSetValue,
      path: value.path,
    };
  },
};
