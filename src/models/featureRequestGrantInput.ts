// this file is @generated
import { extraProperties } from "../json.js";
import { decodeDateTime, decodeObject, decodeString } from "../decode.js";
/** An override to grant for a requested feature. */
export interface FeatureRequestGrantInput {
  /** The requested feature, by code or id. */
  feature: string;
  /** When the override ends: left out, after the trial asked for (else never); `null`, never. */
  validUntil?: Date | null | undefined;
  /** In place of the value asked for. */
  value?: string | null | undefined;
}

/** Converts `FeatureRequestGrantInput` values from (`parse`) and to (`serialize`) their JSON form. */
export const FeatureRequestGrantInputSerializer = {
  parse(json: any, path = "$"): FeatureRequestGrantInput {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["feature", "valid_until", "value"]),
      feature: decodeString(json["feature"], path, "feature"),
      validUntil:
        json["valid_until"] != null
          ? decodeDateTime(json["valid_until"], path, "valid_until")
          : json["valid_until"],
      value:
        json["value"] != null
          ? decodeString(json["value"], path, "value")
          : json["value"],
    };
  },

  serialize(value: FeatureRequestGrantInput): any {
    return {
      ...extraProperties(value, ["feature", "validUntil", "value"]),
      feature: value.feature,
      valid_until: value.validUntil,
      value: value.value,
    };
  },
};
