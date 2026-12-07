// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type InvoiceId, InvoiceIdSerializer } from "./invoiceId.js";
/** An invoice named by another resource. */
export interface InvoiceRef {
  /** The invoice's id. */
  id: InvoiceId;
  /** Its invoice number. */
  number: string;
}

/** Converts `InvoiceRef` values from (`parse`) and to (`serialize`) their JSON form. */
export const InvoiceRefSerializer = {
  parse(json: any, path = "$"): InvoiceRef {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["id", "number"]),
      id: InvoiceIdSerializer.parse(json["id"], decodePath(path, "id")),
      number: decodeString(json["number"], path, "number"),
    };
  },

  serialize(value: InvoiceRef): any {
    return {
      ...extraProperties(value, ["id", "number"]),
      id: InvoiceIdSerializer.serialize(value.id),
      number: value.number,
    };
  },
};
