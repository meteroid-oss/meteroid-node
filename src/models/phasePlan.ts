// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodeString } from "../decode.js";
/** The plan a phase switches to, priced from the phase's start. */
export interface PhasePlan {
  /** By alias; none: the subscription's alias when the version has it, else the default. */
  option?: string | undefined;
  /** By its id or its code. */
  plan: string;
  /** The published version; none: the active one. */
  version?: number | undefined;
}

/** Converts `PhasePlan` values from (`parse`) and to (`serialize`) their JSON form. */
export const PhasePlanSerializer = {
  parse(json: any, path = "$"): PhasePlan {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["option", "plan", "version"]),
      option:
        json["option"] != null ? decodeString(json["option"], path, "option") : undefined,
      plan: decodeString(json["plan"], path, "plan"),
      version:
        json["version"] != null
          ? decodeInteger(json["version"], path, "version")
          : undefined,
    };
  },

  serialize(value: PhasePlan): any {
    return {
      ...extraProperties(value, ["option", "plan", "version"]),
      option: value.option,
      plan: value.plan,
      version: value.version,
    };
  },
};
