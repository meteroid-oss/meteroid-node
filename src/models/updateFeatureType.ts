// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type FeatureKind, FeatureKindSerializer } from "./featureKind.js";
import { type FeatureValueType, FeatureValueTypeSerializer } from "./featureValueType.js";
import { type LimitCountedBy, LimitCountedBySerializer } from "./limitCountedBy.js";
import { type Policy, PolicySerializer } from "./policy.js";
/** A merge patch of the type's fields that change; the others, sent, must read as they are. */
export interface UpdateFeatureType {
  /** Fixed. */
  countedBy?: LimitCountedBy | null | undefined;
  /** Fixed. */
  creditUnit?: string | null | undefined;
  higherIsBetter?: boolean | null | undefined;
  /** Fixed. */
  metric?: string | null | undefined;
  options?: string[] | null | undefined;
  ordered?: boolean | null | undefined;
  /** `null`: per subscription again. */
  perUnitOf?: string | null | undefined;
  policy?: Policy | null | undefined;
  /** Fixed. */
  type?: FeatureKind | null | undefined;
  /** Fixed. */
  valueType?: FeatureValueType | null | undefined;
}

/** Converts `UpdateFeatureType` values from (`parse`) and to (`serialize`) their JSON form. */
export const UpdateFeatureTypeSerializer = {
  parse(json: any, path = "$"): UpdateFeatureType {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "counted_by",
        "credit_unit",
        "higher_is_better",
        "metric",
        "options",
        "ordered",
        "per_unit_of",
        "policy",
        "type",
        "value_type",
      ]),
      countedBy:
        json["counted_by"] != null
          ? LimitCountedBySerializer.parse(
              json["counted_by"],
              decodePath(path, "counted_by")
            )
          : json["counted_by"],
      creditUnit:
        json["credit_unit"] != null
          ? decodeString(json["credit_unit"], path, "credit_unit")
          : json["credit_unit"],
      higherIsBetter:
        json["higher_is_better"] != null
          ? decodeBoolean(json["higher_is_better"], path, "higher_is_better")
          : json["higher_is_better"],
      metric:
        json["metric"] != null
          ? decodeString(json["metric"], path, "metric")
          : json["metric"],
      options:
        json["options"] != null
          ? decodeList(
              json["options"],
              path,
              "options",
              (item: any, p: string, i: number) => decodeString(item, p, i)
            )
          : json["options"],
      ordered:
        json["ordered"] != null
          ? decodeBoolean(json["ordered"], path, "ordered")
          : json["ordered"],
      perUnitOf:
        json["per_unit_of"] != null
          ? decodeString(json["per_unit_of"], path, "per_unit_of")
          : json["per_unit_of"],
      policy:
        json["policy"] != null
          ? PolicySerializer.parse(json["policy"], decodePath(path, "policy"))
          : json["policy"],
      type:
        json["type"] != null
          ? FeatureKindSerializer.parse(json["type"], decodePath(path, "type"))
          : json["type"],
      valueType:
        json["value_type"] != null
          ? FeatureValueTypeSerializer.parse(
              json["value_type"],
              decodePath(path, "value_type")
            )
          : json["value_type"],
    };
  },

  serialize(value: UpdateFeatureType): any {
    return {
      ...extraProperties(value, [
        "countedBy",
        "creditUnit",
        "higherIsBetter",
        "metric",
        "options",
        "ordered",
        "perUnitOf",
        "policy",
        "type",
        "valueType",
      ]),
      counted_by:
        value.countedBy != null
          ? LimitCountedBySerializer.serialize(value.countedBy)
          : value.countedBy,
      credit_unit: value.creditUnit,
      higher_is_better: value.higherIsBetter,
      metric: value.metric,
      options: value.options,
      ordered: value.ordered,
      per_unit_of: value.perUnitOf,
      policy:
        value.policy != null ? PolicySerializer.serialize(value.policy) : value.policy,
      type: value.type != null ? FeatureKindSerializer.serialize(value.type) : value.type,
      value_type:
        value.valueType != null
          ? FeatureValueTypeSerializer.serialize(value.valueType)
          : value.valueType,
    };
  },
};
