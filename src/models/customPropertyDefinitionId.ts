// this file is @generated
import { decodeString } from "../decode.js";
/** An id in its prefixed form, `cpd_` and base62. */
export type CustomPropertyDefinitionId = string;

/** Converts `CustomPropertyDefinitionId` values from (`parse`) and to (`serialize`) their JSON form. */
export const CustomPropertyDefinitionIdSerializer = {
  parse(json: any, path = "$"): CustomPropertyDefinitionId {
    return decodeString(json, path);
  },

  serialize(value: CustomPropertyDefinitionId): any {
    return value;
  },
};
