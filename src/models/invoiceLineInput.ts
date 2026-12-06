// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/**
 * A line written by hand: `quantity × unit_price`, taxed at `tax_rate`. On a tax-inclusive
 * invoice the price includes the tax.
 */
export interface InvoiceLineInput {
  /** Printed under its name. */
  description?: string | null | undefined;
  /** The day after the last it bills; `start_date` on a new line when left out. */
  endDate?: string | null | undefined;
  /**
   * Editing a draft, the `id` of one of its lines: the line is kept (the charge it bills, its
   * product), what is sent replacing its value and what is left out keeping it. A line of
   * sub-lines (tiers, packages) keeps its quantity and price. Left out: a new line, which
   * needs `name`, `quantity` and `unit_price`.
   */
  id?: string | null | undefined;
  /** As printed. */
  name?: string | null | undefined;
  /** A decimal string. */
  quantity?: string | null | undefined;
  /** The days it bills, `end_date` exclusive; the invoice's date on a new line when left out. */
  startDate?: string | null | undefined;
  /** A percentage, `20` for 20%, from 0 to below 100; 0 on a new line when left out. */
  taxRate?: string | null | undefined;
  /** In the currency's major unit. */
  unitPrice?: string | null | undefined;
}

/** Converts `InvoiceLineInput` values from (`parse`) and to (`serialize`) their JSON form. */
export const InvoiceLineInputSerializer = {
  parse(json: any, path = "$"): InvoiceLineInput {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "description",
        "end_date",
        "id",
        "name",
        "quantity",
        "start_date",
        "tax_rate",
        "unit_price",
      ]),
      description:
        json["description"] != null
          ? decodeString(json["description"], path, "description")
          : json["description"],
      endDate:
        json["end_date"] != null
          ? decodeString(json["end_date"], path, "end_date")
          : json["end_date"],
      id: json["id"] != null ? decodeString(json["id"], path, "id") : json["id"],
      name:
        json["name"] != null ? decodeString(json["name"], path, "name") : json["name"],
      quantity:
        json["quantity"] != null
          ? decodeString(json["quantity"], path, "quantity")
          : json["quantity"],
      startDate:
        json["start_date"] != null
          ? decodeString(json["start_date"], path, "start_date")
          : json["start_date"],
      taxRate:
        json["tax_rate"] != null
          ? decodeString(json["tax_rate"], path, "tax_rate")
          : json["tax_rate"],
      unitPrice:
        json["unit_price"] != null
          ? decodeString(json["unit_price"], path, "unit_price")
          : json["unit_price"],
    };
  },

  serialize(value: InvoiceLineInput): any {
    return {
      ...extraProperties(value, [
        "description",
        "endDate",
        "id",
        "name",
        "quantity",
        "startDate",
        "taxRate",
        "unitPrice",
      ]),
      description: value.description,
      end_date: value.endDate,
      id: value.id,
      name: value.name,
      quantity: value.quantity,
      start_date: value.startDate,
      tax_rate: value.taxRate,
      unit_price: value.unitPrice,
    };
  },
};
