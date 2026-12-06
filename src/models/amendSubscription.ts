// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath } from "../decode.js";
import { type AddOnChanges, AddOnChangesSerializer } from "./addOnChanges.js";
import { type ChargeChanges, ChargeChangesSerializer } from "./chargeChanges.js";
import { type When, WhenSerializer } from "./when.js";
/** Changes to a subscription's charges and add-ons, its plan kept. */
export interface AmendSubscription {
  /** Add-ons added, held at another quantity or removed. */
  addOns?: AddOnChanges | undefined;
  /** Charges added, repriced or removed. */
  charges?: ChargeChanges | undefined;
  /** Required: `immediate` or `period_end`. */
  when?: When | null | undefined;
}

/** Converts `AmendSubscription` values from (`parse`) and to (`serialize`) their JSON form. */
export const AmendSubscriptionSerializer = {
  parse(json: any, path = "$"): AmendSubscription {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["add_ons", "charges", "when"]),
      addOns:
        json["add_ons"] != null
          ? AddOnChangesSerializer.parse(json["add_ons"], decodePath(path, "add_ons"))
          : undefined,
      charges:
        json["charges"] != null
          ? ChargeChangesSerializer.parse(json["charges"], decodePath(path, "charges"))
          : undefined,
      when:
        json["when"] != null
          ? WhenSerializer.parse(json["when"], decodePath(path, "when"))
          : json["when"],
    };
  },

  serialize(value: AmendSubscription): any {
    return {
      ...extraProperties(value, ["addOns", "charges", "when"]),
      add_ons:
        value.addOns != null ? AddOnChangesSerializer.serialize(value.addOns) : undefined,
      charges:
        value.charges != null
          ? ChargeChangesSerializer.serialize(value.charges)
          : undefined,
      when: value.when != null ? WhenSerializer.serialize(value.when) : value.when,
    };
  },
};
