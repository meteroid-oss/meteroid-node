// this file is @generated
import { decodeList, decodeMap, decodeString } from "../decode.js";

/**
 * `{"<type code>.<attribute>": ["value", …]}`: the row applies when every attribute holds one of
 * its values.
 */
export type EntitlementCondition = { [key: string]: string[] };

/** Converts `EntitlementCondition` values from (`parse`) and to (`serialize`) their JSON form. */
export const EntitlementConditionSerializer = {
  parse(json: any, path = "$"): EntitlementCondition {
    return decodeMap(json, path, undefined, (entry: any, p: string, key: string) =>
      decodeList(entry, p, key, (item: any, p: string, i: number) =>
        decodeString(item, p, i)
      )
    );
  },

  serialize(value: EntitlementCondition): any {
    return value;
  },
};
