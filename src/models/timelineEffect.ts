// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeList, decodeObject, decodePath } from "../decode.js";
import { type TimelineEntry, TimelineEntrySerializer } from "./timelineEntry.js";
import { type TimelineInvoice, TimelineInvoiceSerializer } from "./timelineInvoice.js";
/** A subscription's timeline written again over a change. */
export interface TimelineEffect {
  entries: TimelineEntry[];
  /** The same with the change. */
  invoicesAfter: TimelineInvoice[];
  /** The invoices ahead without the change, fixed fees before tax and credits. */
  invoicesBefore: TimelineInvoice[];
  totalAfter: number;
  totalBefore: number;
}

/** Converts `TimelineEffect` values from (`parse`) and to (`serialize`) their JSON form. */
export const TimelineEffectSerializer = {
  parse(json: any, path = "$"): TimelineEffect {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "entries",
        "invoices_after",
        "invoices_before",
        "total_after",
        "total_before",
      ]),
      entries: decodeList(
        json["entries"],
        path,
        "entries",
        (item: any, p: string, i: number) =>
          TimelineEntrySerializer.parse(item, decodePath(p, i))
      ),
      invoicesAfter: decodeList(
        json["invoices_after"],
        path,
        "invoices_after",
        (item: any, p: string, i: number) =>
          TimelineInvoiceSerializer.parse(item, decodePath(p, i))
      ),
      invoicesBefore: decodeList(
        json["invoices_before"],
        path,
        "invoices_before",
        (item: any, p: string, i: number) =>
          TimelineInvoiceSerializer.parse(item, decodePath(p, i))
      ),
      totalAfter: decodeInteger(json["total_after"], path, "total_after"),
      totalBefore: decodeInteger(json["total_before"], path, "total_before"),
    };
  },

  serialize(value: TimelineEffect): any {
    return {
      ...extraProperties(value, [
        "entries",
        "invoicesAfter",
        "invoicesBefore",
        "totalAfter",
        "totalBefore",
      ]),
      entries: value.entries.map((item: any) => TimelineEntrySerializer.serialize(item)),
      invoices_after: value.invoicesAfter.map((item: any) =>
        TimelineInvoiceSerializer.serialize(item)
      ),
      invoices_before: value.invoicesBefore.map((item: any) =>
        TimelineInvoiceSerializer.serialize(item)
      ),
      total_after: value.totalAfter,
      total_before: value.totalBefore,
    };
  },
};
