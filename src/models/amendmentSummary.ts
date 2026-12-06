// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodeString } from "../decode.js";
/** The names of what a scheduled amendment adds and removes. */
export interface AmendmentSummary {
  /** The names of the add-ons it adds. */
  addedAddOns: string[];
  /** The names of the charges it adds. */
  addedCharges: string[];
  /** The names of the add-ons it removes. */
  removedAddOns: string[];
  /** The names of the charges it removes. */
  removedCharges: string[];
}

/** Converts `AmendmentSummary` values from (`parse`) and to (`serialize`) their JSON form. */
export const AmendmentSummarySerializer = {
  parse(json: any, path = "$"): AmendmentSummary {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "added_add_ons",
        "added_charges",
        "removed_add_ons",
        "removed_charges",
      ]),
      addedAddOns: decodeList(
        json["added_add_ons"],
        path,
        "added_add_ons",
        (item: any, p: string, i: number) => decodeString(item, p, i)
      ),
      addedCharges: decodeList(
        json["added_charges"],
        path,
        "added_charges",
        (item: any, p: string, i: number) => decodeString(item, p, i)
      ),
      removedAddOns: decodeList(
        json["removed_add_ons"],
        path,
        "removed_add_ons",
        (item: any, p: string, i: number) => decodeString(item, p, i)
      ),
      removedCharges: decodeList(
        json["removed_charges"],
        path,
        "removed_charges",
        (item: any, p: string, i: number) => decodeString(item, p, i)
      ),
    };
  },

  serialize(value: AmendmentSummary): any {
    return {
      ...extraProperties(value, [
        "addedAddOns",
        "addedCharges",
        "removedAddOns",
        "removedCharges",
      ]),
      added_add_ons: value.addedAddOns,
      added_charges: value.addedCharges,
      removed_add_ons: value.removedAddOns,
      removed_charges: value.removedCharges,
    };
  },
};
