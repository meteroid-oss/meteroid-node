// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeInteger,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type DocumentCoupon, DocumentCouponSerializer } from "./documentCoupon.js";
import { type DocumentLine, DocumentLineSerializer } from "./documentLine.js";
import { type DocumentTax, DocumentTaxSerializer } from "./documentTax.js";
import { type DocumentType, DocumentTypeSerializer } from "./documentType.js";
/** A document a change issues, its amounts in minor units, its lines as an invoice's read. */
export interface Document {
  /** What is left to pay once the customer's credit applies, in minor units. */
  amountDue?: number | undefined;
  /** The coupons it applies; absent when none. */
  coupons?: DocumentCoupon[] | undefined;
  /** ISO 4217. */
  currency: string;
  /** What discounts and coupons take off, in minor units. */
  discount?: number | undefined;
  /** Its lines, as an invoice's read. */
  lines: DocumentLine[];
  /** The lines' total before discounts, credit and tax, in minor units. */
  subtotal?: number | undefined;
  /** The tax, in minor units. */
  tax?: number | undefined;
  /** Its tax by rate; absent when it has none. */
  taxes?: DocumentTax[] | undefined;
  /** The total, tax included, in minor units. */
  total: number;
  /** What the document is. */
  type: DocumentType;
}

/** Converts `Document` values from (`parse`) and to (`serialize`) their JSON form. */
export const DocumentSerializer = {
  parse(json: any, path = "$"): Document {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "amount_due",
        "coupons",
        "currency",
        "discount",
        "lines",
        "subtotal",
        "tax",
        "taxes",
        "total",
        "type",
      ]),
      amountDue:
        json["amount_due"] != null
          ? decodeInteger(json["amount_due"], path, "amount_due")
          : undefined,
      coupons:
        json["coupons"] != null
          ? decodeList(
              json["coupons"],
              path,
              "coupons",
              (item: any, p: string, i: number) =>
                DocumentCouponSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      currency: decodeString(json["currency"], path, "currency"),
      discount:
        json["discount"] != null
          ? decodeInteger(json["discount"], path, "discount")
          : undefined,
      lines: decodeList(json["lines"], path, "lines", (item: any, p: string, i: number) =>
        DocumentLineSerializer.parse(item, decodePath(p, i))
      ),
      subtotal:
        json["subtotal"] != null
          ? decodeInteger(json["subtotal"], path, "subtotal")
          : undefined,
      tax: json["tax"] != null ? decodeInteger(json["tax"], path, "tax") : undefined,
      taxes:
        json["taxes"] != null
          ? decodeList(json["taxes"], path, "taxes", (item: any, p: string, i: number) =>
              DocumentTaxSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      total: decodeInteger(json["total"], path, "total"),
      type: DocumentTypeSerializer.parse(json["type"], decodePath(path, "type")),
    };
  },

  serialize(value: Document): any {
    return {
      ...extraProperties(value, [
        "amountDue",
        "coupons",
        "currency",
        "discount",
        "lines",
        "subtotal",
        "tax",
        "taxes",
        "total",
        "type",
      ]),
      amount_due: value.amountDue,
      coupons:
        value.coupons != null
          ? value.coupons.map((item: any) => DocumentCouponSerializer.serialize(item))
          : undefined,
      currency: value.currency,
      discount: value.discount,
      lines: value.lines.map((item: any) => DocumentLineSerializer.serialize(item)),
      subtotal: value.subtotal,
      tax: value.tax,
      taxes:
        value.taxes != null
          ? value.taxes.map((item: any) => DocumentTaxSerializer.serialize(item))
          : undefined,
      total: value.total,
      type: DocumentTypeSerializer.serialize(value.type),
    };
  },
};
