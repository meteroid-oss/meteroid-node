// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** A sub-line of an invoice line credited: how many of its units. */
export interface CreditedSubLine {
  /** Units of the sub-line credited, positive, as a decimal string. */
  quantity: string;
  /** The sub-line, by its `id` (`lines[].sub_lines[].id` of the invoice). */
  subLine: string;
}

/** Converts `CreditedSubLine` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreditedSubLineSerializer = {
  parse(json: any, path = "$"): CreditedSubLine {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["quantity", "sub_line"]),
      quantity: decodeString(json["quantity"], path, "quantity"),
      subLine: decodeString(json["sub_line"], path, "sub_line"),
    };
  },

  serialize(value: CreditedSubLine): any {
    return {
      ...extraProperties(value, ["quantity", "subLine"]),
      quantity: value.quantity,
      sub_line: value.subLine,
    };
  },
};
