// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type FeaturePolicy, FeaturePolicySerializer } from "./featurePolicy.js";
/** Partial update. Code, kind and product are immutable. */
export interface UpdateFeatureRequest {
  /** Omit to leave unchanged; send `null` to clear. */
  description?: string | null | undefined;
  /** Numbers only. */
  higherIsBetter?: boolean | null | undefined;
  /** Moves the rows on the feature's level with it. `null`: the customer. */
  level?: string | null | undefined;
  name?: string | null | undefined;
  policy?: FeaturePolicy | null | undefined;
  /** Selects only. An option a row still uses can't be removed. */
  selectOptions?: string[] | null | undefined;
  selectOrdered?: boolean | null | undefined;
  unit?: string | null | undefined;
}

/** Converts `UpdateFeatureRequest` values from (`parse`) and to (`serialize`) their JSON form. */
export const UpdateFeatureRequestSerializer = {
  parse(json: any, path = "$"): UpdateFeatureRequest {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "description",
        "higher_is_better",
        "level",
        "name",
        "policy",
        "select_options",
        "select_ordered",
        "unit",
      ]),
      description:
        json["description"] != null
          ? decodeString(json["description"], path, "description")
          : json["description"],
      higherIsBetter:
        json["higher_is_better"] != null
          ? decodeBoolean(json["higher_is_better"], path, "higher_is_better")
          : json["higher_is_better"],
      level:
        json["level"] != null
          ? decodeString(json["level"], path, "level")
          : json["level"],
      name:
        json["name"] != null ? decodeString(json["name"], path, "name") : json["name"],
      policy:
        json["policy"] != null
          ? FeaturePolicySerializer.parse(json["policy"], decodePath(path, "policy"))
          : json["policy"],
      selectOptions:
        json["select_options"] != null
          ? decodeList(
              json["select_options"],
              path,
              "select_options",
              (item: any, p: string, i: number) => decodeString(item, p, i)
            )
          : json["select_options"],
      selectOrdered:
        json["select_ordered"] != null
          ? decodeBoolean(json["select_ordered"], path, "select_ordered")
          : json["select_ordered"],
      unit:
        json["unit"] != null ? decodeString(json["unit"], path, "unit") : json["unit"],
    };
  },

  serialize(value: UpdateFeatureRequest): any {
    return {
      ...extraProperties(value, [
        "description",
        "higherIsBetter",
        "level",
        "name",
        "policy",
        "selectOptions",
        "selectOrdered",
        "unit",
      ]),
      description: value.description,
      higher_is_better: value.higherIsBetter,
      level: value.level,
      name: value.name,
      policy:
        value.policy != null
          ? FeaturePolicySerializer.serialize(value.policy)
          : value.policy,
      select_options: value.selectOptions,
      select_ordered: value.selectOrdered,
      unit: value.unit,
    };
  },
};
