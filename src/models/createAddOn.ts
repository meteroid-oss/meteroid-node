// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeInteger,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type Charge, ChargeSerializer } from "./charge.js";
import { type EntitlementInput, EntitlementInputSerializer } from "./entitlementInput.js";
/** An add-on to create: a priced charge, with what it grants. */
export interface CreateAddOn {
  /**
   * A priced charge (a quantity or a preset, and a price at least): one price per currency
   * and cadence, each `*`. How it bills never changes once created.
   */
  charge: Charge;
  /** Unique per tenant, immutable; the name's slug when left out. */
  code?: string | null | undefined;
  /** 4,096 characters at most. */
  description?: string | null | undefined;
  /** Its rows; `add` by default when it is bought several times or per seat, else `raise_to`. */
  entitlements?: EntitlementInput[] | undefined;
  /**
   * How many a subscription may hold, 1 or more; none: no limit. One charging per seat is
   * held once.
   */
  maxInstances?: number | null | undefined;
  /** 1 to 255 characters. */
  name: string;
  /** Customers may add it themselves (portal, checkout); `false` when left out. */
  selfServiceable?: boolean | undefined;
}

/** Converts `CreateAddOn` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreateAddOnSerializer = {
  parse(json: any, path = "$"): CreateAddOn {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "charge",
        "code",
        "description",
        "entitlements",
        "max_instances",
        "name",
        "self_serviceable",
      ]),
      charge: ChargeSerializer.parse(json["charge"], decodePath(path, "charge")),
      code:
        json["code"] != null ? decodeString(json["code"], path, "code") : json["code"],
      description:
        json["description"] != null
          ? decodeString(json["description"], path, "description")
          : json["description"],
      entitlements:
        json["entitlements"] != null
          ? decodeList(
              json["entitlements"],
              path,
              "entitlements",
              (item: any, p: string, i: number) =>
                EntitlementInputSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      maxInstances:
        json["max_instances"] != null
          ? decodeInteger(json["max_instances"], path, "max_instances")
          : json["max_instances"],
      name: decodeString(json["name"], path, "name"),
      selfServiceable:
        json["self_serviceable"] != null
          ? decodeBoolean(json["self_serviceable"], path, "self_serviceable")
          : undefined,
    };
  },

  serialize(value: CreateAddOn): any {
    return {
      ...extraProperties(value, [
        "charge",
        "code",
        "description",
        "entitlements",
        "maxInstances",
        "name",
        "selfServiceable",
      ]),
      charge: ChargeSerializer.serialize(value.charge),
      code: value.code,
      description: value.description,
      entitlements:
        value.entitlements != null
          ? value.entitlements.map((item: any) =>
              EntitlementInputSerializer.serialize(item)
            )
          : undefined,
      max_instances: value.maxInstances,
      name: value.name,
      self_serviceable: value.selfServiceable,
    };
  },
};
