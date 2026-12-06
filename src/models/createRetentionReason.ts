// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** A reason, last in the flow; 20 live at most. */
export interface CreateRetentionReason {
  /** 1 to 120 characters. */
  label: string;
  /** A live retention offer, by its id (`rofr_…`); none: the customer confirms the cancellation. */
  offer?: string | null | undefined;
}

/** Converts `CreateRetentionReason` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreateRetentionReasonSerializer = {
  parse(json: any, path = "$"): CreateRetentionReason {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["label", "offer"]),
      label: decodeString(json["label"], path, "label"),
      offer:
        json["offer"] != null
          ? decodeString(json["offer"], path, "offer")
          : json["offer"],
    };
  },

  serialize(value: CreateRetentionReason): any {
    return {
      ...extraProperties(value, ["label", "offer"]),
      label: value.label,
      offer: value.offer,
    };
  },
};
