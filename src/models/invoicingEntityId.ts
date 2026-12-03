// this file is @generated
import { decodeString } from "../decode.js";
/** An id in its prefixed form, `ive_` and base62. */
export type InvoicingEntityId = string;

/** Converts `InvoicingEntityId` values from (`parse`) and to (`serialize`) their JSON form. */
export const InvoicingEntityIdSerializer = {
  parse(json: any, path = "$"): InvoicingEntityId {
    return decodeString(json, path);
  },

  serialize(value: InvoicingEntityId): any {
    return value;
  },
};
