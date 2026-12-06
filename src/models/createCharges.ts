// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath, decodeString } from "../decode.js";
import { type Charge, ChargeSerializer } from "./charge.js";
import { type ChargeOverride, ChargeOverrideSerializer } from "./chargeOverride.js";
/** How a new subscription's charges differ from its plan's. */
export interface CreateCharges {
  /**
   * Charges beside the plan's, each with one price in the subscription's currency, 100 at
   * most.
   */
  add?: Charge[] | undefined;
  /** Plan charges at another price, 100 at most. */
  override?: ChargeOverride[] | undefined;
  /** Plan charges left out, by product code. */
  remove?: string[] | undefined;
}

/** Converts `CreateCharges` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreateChargesSerializer = {
  parse(json: any, path = "$"): CreateCharges {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["add", "override", "remove"]),
      add:
        json["add"] != null
          ? decodeList(json["add"], path, "add", (item: any, p: string, i: number) =>
              ChargeSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      override:
        json["override"] != null
          ? decodeList(
              json["override"],
              path,
              "override",
              (item: any, p: string, i: number) =>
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

  serialize(value: CreateCharges): any {
    return {
      ...extraProperties(value, ["add", "override", "remove"]),
      add:
        value.add != null
          ? value.add.map((item: any) => ChargeSerializer.serialize(item))
          : undefined,
      override:
        value.override != null
          ? value.override.map((item: any) => ChargeOverrideSerializer.serialize(item))
          : undefined,
      remove: value.remove,
    };
  },
};
