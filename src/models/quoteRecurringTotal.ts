// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodePath } from "../decode.js";
import { type Cadence, CadenceSerializer } from "./cadence.js";
/** What the quote bills by cadence, in minor units, before tax. */
export interface QuoteRecurringTotal {
  amount: number;
  /** Absent: billed once. */
  cadence?: Cadence | undefined;
  /** Before the lines' discounts. */
  listAmount: number;
}

/** Converts `QuoteRecurringTotal` values from (`parse`) and to (`serialize`) their JSON form. */
export const QuoteRecurringTotalSerializer = {
  parse(json: any, path = "$"): QuoteRecurringTotal {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["amount", "cadence", "list_amount"]),
      amount: decodeInteger(json["amount"], path, "amount"),
      cadence:
        json["cadence"] != null
          ? CadenceSerializer.parse(json["cadence"], decodePath(path, "cadence"))
          : undefined,
      listAmount: decodeInteger(json["list_amount"], path, "list_amount"),
    };
  },

  serialize(value: QuoteRecurringTotal): any {
    return {
      ...extraProperties(value, ["amount", "cadence", "listAmount"]),
      amount: value.amount,
      cadence:
        value.cadence != null ? CadenceSerializer.serialize(value.cadence) : undefined,
      list_amount: value.listAmount,
    };
  },
};
