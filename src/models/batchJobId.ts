// this file is @generated
import { decodeString } from "../decode.js";
/** An id in its prefixed form, `bjob_` and base62. */
export type BatchJobId = string;

/** Converts `BatchJobId` values from (`parse`) and to (`serialize`) their JSON form. */
export const BatchJobIdSerializer = {
  parse(json: any, path = "$"): BatchJobId {
    return decodeString(json, path);
  },

  serialize(value: BatchJobId): any {
    return value;
  },
};
