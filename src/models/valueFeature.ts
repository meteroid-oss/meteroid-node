// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type FeatureValueType, FeatureValueTypeSerializer } from "./featureValueType.js";
/** A value: a number, a text, one of a select's options, or any JSON. */
export interface ValueFeature {
  /** A number's direction: a higher one is the better grant (true by default). */
  higherIsBetter?: boolean | undefined;
  /** A select's options, distinct; one a row still holds cannot be removed. */
  options?: string[] | undefined;
  /** A select's options rank its grants, the last the best (false by default). */
  ordered?: boolean | undefined;
  /** `value`: names this variant of `FeatureType`. */
  type: "value";
  valueType: FeatureValueType;
}

/** Converts `ValueFeature` values from (`parse`) and to (`serialize`) their JSON form. */
export const ValueFeatureSerializer = {
  parse(json: any, path = "$"): ValueFeature {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "higher_is_better",
        "options",
        "ordered",
        "type",
        "value_type",
      ]),
      higherIsBetter:
        json["higher_is_better"] != null
          ? decodeBoolean(json["higher_is_better"], path, "higher_is_better")
          : undefined,
      options:
        json["options"] != null
          ? decodeList(
              json["options"],
              path,
              "options",
              (item: any, p: string, i: number) => decodeString(item, p, i)
            )
          : undefined,
      ordered:
        json["ordered"] != null
          ? decodeBoolean(json["ordered"], path, "ordered")
          : undefined,
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "value")
          : "value",
      valueType: FeatureValueTypeSerializer.parse(
        json["value_type"],
        decodePath(path, "value_type")
      ),
    };
  },

  serialize(value: ValueFeature): any {
    return {
      ...extraProperties(value, [
        "higherIsBetter",
        "options",
        "ordered",
        "type",
        "valueType",
      ]),
      higher_is_better: value.higherIsBetter,
      options: value.options,
      ordered: value.ordered,
      type: value.type ?? "value",
      value_type: FeatureValueTypeSerializer.serialize(value.valueType),
    };
  },
};
