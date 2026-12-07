// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** Until billing starts: a free trial's days. */
export interface UntilBillingStartsDuration {
  /** `until_billing_starts`: names this variant of `Duration`. */
  type: "until_billing_starts";
}

/** Converts `UntilBillingStartsDuration` values from (`parse`) and to (`serialize`) their JSON form. */
export const UntilBillingStartsDurationSerializer = {
  parse(json: any, path = "$"): UntilBillingStartsDuration {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["type"]),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "until_billing_starts")
          : "until_billing_starts",
    };
  },

  serialize(value: UntilBillingStartsDuration): any {
    return {
      ...extraProperties(value, ["type"]),
      type: value.type ?? "until_billing_starts",
    };
  },
};
