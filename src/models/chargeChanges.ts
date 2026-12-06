// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath, decodeString } from "../decode.js";
import { type Charge, ChargeSerializer } from "./charge.js";
import { type ChargeOverride, ChargeOverrideSerializer } from "./chargeOverride.js";
/** How an amendment changes the subscription's charges. */
export interface ChargeChanges {
  /** Charges beside the plan's, each with one price in the subscription's currency. */
  add?: Charge[] | undefined;
  /** Charges of the subscription at another price. */
  edit?: ChargeOverride[] | undefined;
  /** Charges removed, by product code. */
  remove?: string[] | undefined;
}

/** Converts `ChargeChanges` values from (`parse`) and to (`serialize`) their JSON form. */
export const ChargeChangesSerializer = {
  parse(json: any, path = "$"): ChargeChanges {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["add", "edit", "remove"]),
      add:
        json["add"] != null
          ? decodeList(json["add"], path, "add", (item: any, p: string, i: number) =>
              ChargeSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      edit:
        json["edit"] != null
          ? decodeList(json["edit"], path, "edit", (item: any, p: string, i: number) =>
              ChargeOverrideSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      remove:
        json["remove"] != null
          ? decodeList(
              json["remove"],
              path,
              "remove",
              (item: any, p: string, i: number) => decodeString(item, p, i)
            )
          : undefined,
    };
  },

  serialize(value: ChargeChanges): any {
    return {
      ...extraProperties(value, ["add", "edit", "remove"]),
      add:
        value.add != null
          ? value.add.map((item: any) => ChargeSerializer.serialize(item))
          : undefined,
      edit:
        value.edit != null
          ? value.edit.map((item: any) => ChargeOverrideSerializer.serialize(item))
          : undefined,
      remove: value.remove,
    };
  },
};
