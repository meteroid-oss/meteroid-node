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
/** What a `VALUE` feature holds. */
export interface FeatureValueSpec {
  /** Numbers: which way is better, for Raise to and Cap at. */
  higherIsBetter?: boolean | null | undefined;
  /** Select: the allowed values, worst first when `ordered`. */
  options?: string[] | undefined;
  ordered?: boolean | undefined;
  type: FeatureValueType;
}

/** Converts `FeatureValueSpec` values from (`parse`) and to (`serialize`) their JSON form. */
export const FeatureValueSpecSerializer = {
  parse(json: any, path = "$"): FeatureValueSpec {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["higher_is_better", "options", "ordered", "type"]),
      higherIsBetter:
        json["higher_is_better"] != null
          ? decodeBoolean(json["higher_is_better"], path, "higher_is_better")
          : json["higher_is_better"],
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
      type: FeatureValueTypeSerializer.parse(json["type"], decodePath(path, "type")),
    };
  },

  serialize(value: FeatureValueSpec): any {
    return {
      ...extraProperties(value, ["higherIsBetter", "options", "ordered", "type"]),
      higher_is_better: value.higherIsBetter,
      options: value.options,
      ordered: value.ordered,
      type: FeatureValueTypeSerializer.serialize(value.type),
    };
  },
};
