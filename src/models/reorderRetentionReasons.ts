// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodeString } from "../decode.js";
/** Every live reason, in the order the flow asks them. */
export interface ReorderRetentionReasons {
  /** The ids of all the live reasons, each once. */
  ids: string[];
}

/** Converts `ReorderRetentionReasons` values from (`parse`) and to (`serialize`) their JSON form. */
export const ReorderRetentionReasonsSerializer = {
  parse(json: any, path = "$"): ReorderRetentionReasons {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["ids"]),
      ids: decodeList(json["ids"], path, "ids", (item: any, p: string, i: number) =>
        decodeString(item, p, i)
      ),
    };
  },

  serialize(value: ReorderRetentionReasons): any {
    return {
      ...extraProperties(value, ["ids"]),
      ids: value.ids,
    };
  },
};
