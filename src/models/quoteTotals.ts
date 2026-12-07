// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeInteger,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type ContractValue, ContractValueSerializer } from "./contractValue.js";
import {
  type QuoteRecurringTotal,
  QuoteRecurringTotalSerializer,
} from "./quoteRecurringTotal.js";
/** What the quote adds up to, amounts in minor units of `currency`. */
export interface QuoteTotals {
  contract?: ContractValue | undefined;
  currency: string;
  /** The subscription's first invoice, before tax. */
  firstInvoice?: number | undefined;
  /** The day it is issued. */
  firstInvoiceDate?: string | undefined;
  /** By cadence, shortest first; one-time charges last. */
  recurring: QuoteRecurringTotal[];
  /** Some line bills usage, which the totals leave out. */
  usage: boolean;
}

/** Converts `QuoteTotals` values from (`parse`) and to (`serialize`) their JSON form. */
export const QuoteTotalsSerializer = {
  parse(json: any, path = "$"): QuoteTotals {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "contract",
        "currency",
        "first_invoice",
        "first_invoice_date",
        "recurring",
        "usage",
      ]),
      contract:
        json["contract"] != null
          ? ContractValueSerializer.parse(json["contract"], decodePath(path, "contract"))
          : undefined,
      currency: decodeString(json["currency"], path, "currency"),
      firstInvoice:
        json["first_invoice"] != null
          ? decodeInteger(json["first_invoice"], path, "first_invoice")
          : undefined,
      firstInvoiceDate:
        json["first_invoice_date"] != null
          ? decodeString(json["first_invoice_date"], path, "first_invoice_date")
          : undefined,
      recurring: decodeList(
        json["recurring"],
        path,
        "recurring",
        (item: any, p: string, i: number) =>
          QuoteRecurringTotalSerializer.parse(item, decodePath(p, i))
      ),
      usage: decodeBoolean(json["usage"], path, "usage"),
    };
  },

  serialize(value: QuoteTotals): any {
    return {
      ...extraProperties(value, [
        "contract",
        "currency",
        "firstInvoice",
        "firstInvoiceDate",
        "recurring",
        "usage",
      ]),
      contract:
        value.contract != null
          ? ContractValueSerializer.serialize(value.contract)
          : undefined,
      currency: value.currency,
      first_invoice: value.firstInvoice,
      first_invoice_date: value.firstInvoiceDate,
      recurring: value.recurring.map((item: any) =>
        QuoteRecurringTotalSerializer.serialize(item)
      ),
      usage: value.usage,
    };
  },
};
