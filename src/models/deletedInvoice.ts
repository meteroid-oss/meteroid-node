// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath } from "../decode.js";
import { type InvoiceId, InvoiceIdSerializer } from "./invoiceId.js";
/** The draft invoice `invoice.deleted` is about: it is gone, so only its id is known. */
export interface DeletedInvoice {
  id: InvoiceId;
}

/** Converts `DeletedInvoice` values from (`parse`) and to (`serialize`) their JSON form. */
export const DeletedInvoiceSerializer = {
  parse(json: any, path = "$"): DeletedInvoice {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["id"]),
      id: InvoiceIdSerializer.parse(json["id"], decodePath(path, "id")),
    };
  },

  serialize(value: DeletedInvoice): any {
    return {
      ...extraProperties(value, ["id"]),
      id: InvoiceIdSerializer.serialize(value.id),
    };
  },
};
