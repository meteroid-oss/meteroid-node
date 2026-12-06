// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeInteger,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type CreditedSubLine, CreditedSubLineSerializer } from "./creditedSubLine.js";
/** An invoice line credited, by exactly one of `quantity`, `amount` and `sub_lines`. */
export interface CreditedLine {
  /**
   * An amount credited before tax, in minor units, at most what is left of the line: for a
   * line no unit price expresses (a minimum's shortfall, usage priced in credits).
   */
  amount?: number | null | undefined;
  /** The invoice line, by its `id` (`lines[].id` of the invoice). */
  line: string;
  /**
   * Units credited at the line's unit price; a line priced by tiers, a volume or a package
   * credits what its model priced less what it prices the units kept. The note's line keeps
   * the invoice line's `quantity` and reads the rate that amounts to: 2 of 3 units at 11.99
   * read `quantity` 3 at `unit_price` 7.99333…, 23.98 in all.
   */
  quantity?: string | null | undefined;
  /** Sub-lines credited; the line's other sub-lines are not. */
  subLines?: CreditedSubLine[] | undefined;
}

/** Converts `CreditedLine` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreditedLineSerializer = {
  parse(json: any, path = "$"): CreditedLine {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["amount", "line", "quantity", "sub_lines"]),
      amount:
        json["amount"] != null
          ? decodeInteger(json["amount"], path, "amount")
          : json["amount"],
      line: decodeString(json["line"], path, "line"),
      quantity:
        json["quantity"] != null
          ? decodeString(json["quantity"], path, "quantity")
          : json["quantity"],
      subLines:
        json["sub_lines"] != null
          ? decodeList(
              json["sub_lines"],
              path,
              "sub_lines",
              (item: any, p: string, i: number) =>
                CreditedSubLineSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
    };
  },

  serialize(value: CreditedLine): any {
    return {
      ...extraProperties(value, ["amount", "line", "quantity", "subLines"]),
      amount: value.amount,
      line: value.line,
      quantity: value.quantity,
      sub_lines:
        value.subLines != null
          ? value.subLines.map((item: any) => CreditedSubLineSerializer.serialize(item))
          : undefined,
    };
  },
};
