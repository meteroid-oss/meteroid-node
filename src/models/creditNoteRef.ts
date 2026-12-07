// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type CreditNoteId, CreditNoteIdSerializer } from "./creditNoteId.js";
/** A credit note named by another resource. */
export interface CreditNoteRef {
  /** The credit note's id. */
  id: CreditNoteId;
  /** Its credit note number. */
  number: string;
}

/** Converts `CreditNoteRef` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreditNoteRefSerializer = {
  parse(json: any, path = "$"): CreditNoteRef {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["id", "number"]),
      id: CreditNoteIdSerializer.parse(json["id"], decodePath(path, "id")),
      number: decodeString(json["number"], path, "number"),
    };
  },

  serialize(value: CreditNoteRef): any {
    return {
      ...extraProperties(value, ["id", "number"]),
      id: CreditNoteIdSerializer.serialize(value.id),
      number: value.number,
    };
  },
};
