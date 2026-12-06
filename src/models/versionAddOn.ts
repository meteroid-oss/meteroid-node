// this file is @generated
import { extraProperties } from "../json.js";
import { decodeBoolean, decodeInteger, decodeObject, decodeString } from "../decode.js";
/** An add-on the version offers. */
export interface VersionAddOn {
  /** The add-on, by code (id or code on input). */
  addOn: string;
  /** How many of it a subscription may hold; overrides the add-on's own. */
  maxInstances?: number | undefined;
  /** Customers may add it themselves (portal, checkout); overrides the add-on's own. */
  selfServiceable?: boolean | undefined;
}

/** Converts `VersionAddOn` values from (`parse`) and to (`serialize`) their JSON form. */
export const VersionAddOnSerializer = {
  parse(json: any, path = "$"): VersionAddOn {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["add_on", "max_instances", "self_serviceable"]),
      addOn: decodeString(json["add_on"], path, "add_on"),
      maxInstances:
        json["max_instances"] != null
          ? decodeInteger(json["max_instances"], path, "max_instances")
          : undefined,
      selfServiceable:
        json["self_serviceable"] != null
          ? decodeBoolean(json["self_serviceable"], path, "self_serviceable")
          : undefined,
    };
  },

  serialize(value: VersionAddOn): any {
    return {
      ...extraProperties(value, ["addOn", "maxInstances", "selfServiceable"]),
      add_on: value.addOn,
      max_instances: value.maxInstances,
      self_serviceable: value.selfServiceable,
    };
  },
};
