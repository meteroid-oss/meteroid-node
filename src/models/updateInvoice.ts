// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeList,
  decodeMap,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type InvoiceLineInput, InvoiceLineInputSerializer } from "./invoiceLineInput.js";
/**
 * A JSON merge patch of an invoice: its custom properties at any status; its lines, memo,
 * purchase order and due date while it is a draft.
 */
export interface UpdateInvoice {
  /**
   * A draft's or an unpaid issued invoice's. `false`: no automatic charge is made, neither its
   * first nor a retry; set back to `true`, its next attempt is planned as the dunning policy
   * would have.
   */
  autoCollection?: boolean | null | undefined;
  /**
   * Merged into the invoice's: a key sent `null` is removed. Validated against the tenant's
   * invoice custom property definitions.
   */
  customProperties?: { [key: string]: unknown } | null | undefined;
  /** A draft's; `null`: its net terms from the day it is issued. */
  dueDate?: string | null | undefined;
  /**
   * A draft's lines, all of them (a list replaces): a line kept is named by its `id`, a line
   * left out is removed, a line without an `id` is added. The draft then finalizes from these
   * lines as written, no longer priced again from the usage.
   */
  lines?: InvoiceLineInput[] | null | undefined;
  /** A draft's; `null` clears it. */
  memo?: string | null | undefined;
  /** A draft's; `null` clears it. */
  purchaseOrder?: string | null | undefined;
}

/** Converts `UpdateInvoice` values from (`parse`) and to (`serialize`) their JSON form. */
export const UpdateInvoiceSerializer = {
  parse(json: any, path = "$"): UpdateInvoice {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "auto_collection",
        "custom_properties",
        "due_date",
        "lines",
        "memo",
        "purchase_order",
      ]),
      autoCollection:
        json["auto_collection"] != null
          ? decodeBoolean(json["auto_collection"], path, "auto_collection")
          : json["auto_collection"],
      customProperties:
        json["custom_properties"] != null
          ? decodeMap(
              json["custom_properties"],
              path,
              "custom_properties",
              (entry: any) => entry
            )
          : json["custom_properties"],
      dueDate:
        json["due_date"] != null
          ? decodeString(json["due_date"], path, "due_date")
          : json["due_date"],
      lines:
        json["lines"] != null
          ? decodeList(json["lines"], path, "lines", (item: any, p: string, i: number) =>
              InvoiceLineInputSerializer.parse(item, decodePath(p, i))
            )
          : json["lines"],
      memo:
        json["memo"] != null ? decodeString(json["memo"], path, "memo") : json["memo"],
      purchaseOrder:
        json["purchase_order"] != null
          ? decodeString(json["purchase_order"], path, "purchase_order")
          : json["purchase_order"],
    };
  },

  serialize(value: UpdateInvoice): any {
    return {
      ...extraProperties(value, [
        "autoCollection",
        "customProperties",
        "dueDate",
        "lines",
        "memo",
        "purchaseOrder",
      ]),
      auto_collection: value.autoCollection,
      custom_properties: value.customProperties,
      due_date: value.dueDate,
      lines:
        value.lines != null
          ? value.lines.map((item: any) => InvoiceLineInputSerializer.serialize(item))
          : value.lines,
      memo: value.memo,
      purchase_order: value.purchaseOrder,
    };
  },
};
