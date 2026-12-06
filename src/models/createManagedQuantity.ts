// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type OnDecrease, OnDecreaseSerializer } from "./onDecrease.js";
import { type OnIncrease, OnIncreaseSerializer } from "./onIncrease.js";
/** A managed quantity to create. */
export interface CreateManagedQuantity {
  /** Lowercase letters, digits, `_` and `-`, 64 at most; unique per tenant, immutable. */
  code: string;
  /** 1 to 255 characters. */
  name: string;
  /** `at_period_end` when left out. */
  onDecrease?: OnDecrease | undefined;
  /** `immediately` when left out. */
  onIncrease?: OnIncrease | undefined;
}

/** Converts `CreateManagedQuantity` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreateManagedQuantitySerializer = {
  parse(json: any, path = "$"): CreateManagedQuantity {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["code", "name", "on_decrease", "on_increase"]),
      code: decodeString(json["code"], path, "code"),
      name: decodeString(json["name"], path, "name"),
      onDecrease:
        json["on_decrease"] != null
          ? OnDecreaseSerializer.parse(
              json["on_decrease"],
              decodePath(path, "on_decrease")
            )
          : undefined,
      onIncrease:
        json["on_increase"] != null
          ? OnIncreaseSerializer.parse(
              json["on_increase"],
              decodePath(path, "on_increase")
            )
          : undefined,
    };
  },

  serialize(value: CreateManagedQuantity): any {
    return {
      ...extraProperties(value, ["code", "name", "onDecrease", "onIncrease"]),
      code: value.code,
      name: value.name,
      on_decrease:
        value.onDecrease != null
          ? OnDecreaseSerializer.serialize(value.onDecrease)
          : undefined,
      on_increase:
        value.onIncrease != null
          ? OnIncreaseSerializer.serialize(value.onIncrease)
          : undefined,
    };
  },
};
