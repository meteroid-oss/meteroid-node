// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type OnDecrease, OnDecreaseSerializer } from "./onDecrease.js";
import { type OnIncrease, OnIncreaseSerializer } from "./onIncrease.js";
/** A merge patch; the code never changes. */
export interface UpdateManagedQuantity {
  /** 1 to 255 characters. */
  name?: string | null | undefined;
  /** Applies to the changes made from then on. */
  onDecrease?: OnDecrease | null | undefined;
  /** Applies to the changes made from then on. */
  onIncrease?: OnIncrease | null | undefined;
}

/** Converts `UpdateManagedQuantity` values from (`parse`) and to (`serialize`) their JSON form. */
export const UpdateManagedQuantitySerializer = {
  parse(json: any, path = "$"): UpdateManagedQuantity {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["name", "on_decrease", "on_increase"]),
      name:
        json["name"] != null ? decodeString(json["name"], path, "name") : json["name"],
      onDecrease:
        json["on_decrease"] != null
          ? OnDecreaseSerializer.parse(
              json["on_decrease"],
              decodePath(path, "on_decrease")
            )
          : json["on_decrease"],
      onIncrease:
        json["on_increase"] != null
          ? OnIncreaseSerializer.parse(
              json["on_increase"],
              decodePath(path, "on_increase")
            )
          : json["on_increase"],
    };
  },

  serialize(value: UpdateManagedQuantity): any {
    return {
      ...extraProperties(value, ["name", "onDecrease", "onIncrease"]),
      name: value.name,
      on_decrease:
        value.onDecrease != null
          ? OnDecreaseSerializer.serialize(value.onDecrease)
          : value.onDecrease,
      on_increase:
        value.onIncrease != null
          ? OnIncreaseSerializer.serialize(value.onIncrease)
          : value.onIncrease,
    };
  },
};
