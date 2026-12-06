// this file is @generated
import { extraProperties } from "../json.js";
import { decodeMap, decodeObject } from "../decode.js";
/** A JSON merge patch of a credit note: its custom properties. */
export interface UpdateCreditNote {
  /**
   * Merged into the note's: a key sent `null` is removed. Validated against the tenant's credit
   * note custom property definitions.
   */
  customProperties?: { [key: string]: unknown } | null | undefined;
}

/** Converts `UpdateCreditNote` values from (`parse`) and to (`serialize`) their JSON form. */
export const UpdateCreditNoteSerializer = {
  parse(json: any, path = "$"): UpdateCreditNote {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["custom_properties"]),
      customProperties:
        json["custom_properties"] != null
          ? decodeMap(
              json["custom_properties"],
              path,
              "custom_properties",
              (entry: any) => entry
            )
          : json["custom_properties"],
    };
  },

  serialize(value: UpdateCreditNote): any {
    return {
      ...extraProperties(value, ["customProperties"]),
      custom_properties: value.customProperties,
    };
  },
};
