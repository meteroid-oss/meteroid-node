// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** A merge patch of a reason: a field left out is unchanged, `offer: null` makes none. */
export interface UpdateRetentionReason {
  label?: string | null | undefined;
  offer?: string | null | undefined;
}

/** Converts `UpdateRetentionReason` values from (`parse`) and to (`serialize`) their JSON form. */
export const UpdateRetentionReasonSerializer = {
  parse(json: any, path = "$"): UpdateRetentionReason {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["label", "offer"]),
      label:
        json["label"] != null
          ? decodeString(json["label"], path, "label")
          : json["label"],
      offer:
        json["offer"] != null
          ? decodeString(json["offer"], path, "offer")
          : json["offer"],
    };
  },

  serialize(value: UpdateRetentionReason): any {
    return {
      ...extraProperties(value, ["label", "offer"]),
      label: value.label,
      offer: value.offer,
    };
  },
};
