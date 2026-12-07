// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodeString } from "../decode.js";
/** It moves to `plan`, as written. */
export interface SwitchWithoutPaymentMethodInput {
  /** The option, by alias; left out, the plan change picks it as one naming none. */
  option?: string | null | undefined;
  /** The plan, by code or id. */
  plan: string;
  /** `switch`: names this variant of `TrialMissingPaymentMethodInput`. */
  type: "switch";
  /** A published version's number; the active one when left out. */
  version?: number | null | undefined;
}

/** Converts `SwitchWithoutPaymentMethodInput` values from (`parse`) and to (`serialize`) their JSON form. */
export const SwitchWithoutPaymentMethodInputSerializer = {
  parse(json: any, path = "$"): SwitchWithoutPaymentMethodInput {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["option", "plan", "type", "version"]),
      option:
        json["option"] != null
          ? decodeString(json["option"], path, "option")
          : json["option"],
      plan: decodeString(json["plan"], path, "plan"),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "switch")
          : "switch",
      version:
        json["version"] != null
          ? decodeInteger(json["version"], path, "version")
          : json["version"],
    };
  },

  serialize(value: SwitchWithoutPaymentMethodInput): any {
    return {
      ...extraProperties(value, ["option", "plan", "type", "version"]),
      option: value.option,
      plan: value.plan,
      type: value.type ?? "switch",
      version: value.version,
    };
  },
};
