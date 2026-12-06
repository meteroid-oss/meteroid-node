// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeDateTime,
  decodeInteger,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type AddOnId, AddOnIdSerializer } from "./addOnId.js";
import { type Charge, ChargeSerializer } from "./charge.js";
import { type Entitlement, EntitlementSerializer } from "./entitlement.js";
/**
 * A charge sold beside a plan: one product, priced per currency and cadence, the
 * subscription's cadence picking its price. A plan version offers it (`add_ons`), a
 * subscription holds it.
 */
export interface AddOn {
  /** No longer sold; the subscriptions holding it keep it. */
  archived: boolean;
  /** Its prices are each in every option (`*`). */
  charge: Charge;
  /** Unique per tenant, immutable; paths and plan versions take it in place of the id. */
  code: string;
  /** When the add-on was created. */
  createdAt: Date;
  /** What the add-on is, in the tenant's words. */
  description?: string | undefined;
  /** Its rows, canonical; each counts per instance held (seats held for one sold per seat). */
  entitlements: Entitlement[];
  /** The add-on's id. */
  id: AddOnId;
  /** How many a subscription may hold; none: no limit. One charging per seat is held once. */
  maxInstances?: number | undefined;
  /** What a buyer reads, on the portal, checkout and invoices. */
  name: string;
  /** Customers may add it themselves (portal, checkout). */
  selfServiceable: boolean;
}

/** Converts `AddOn` values from (`parse`) and to (`serialize`) their JSON form. */
export const AddOnSerializer = {
  parse(json: any, path = "$"): AddOn {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "archived",
        "charge",
        "code",
        "created_at",
        "description",
        "entitlements",
        "id",
        "max_instances",
        "name",
        "self_serviceable",
      ]),
      archived: decodeBoolean(json["archived"], path, "archived"),
      charge: ChargeSerializer.parse(json["charge"], decodePath(path, "charge")),
      code: decodeString(json["code"], path, "code"),
      createdAt: decodeDateTime(json["created_at"], path, "created_at"),
      description:
        json["description"] != null
          ? decodeString(json["description"], path, "description")
          : undefined,
      entitlements: decodeList(
        json["entitlements"],
        path,
        "entitlements",
        (item: any, p: string, i: number) =>
          EntitlementSerializer.parse(item, decodePath(p, i))
      ),
      id: AddOnIdSerializer.parse(json["id"], decodePath(path, "id")),
      maxInstances:
        json["max_instances"] != null
          ? decodeInteger(json["max_instances"], path, "max_instances")
          : undefined,
      name: decodeString(json["name"], path, "name"),
      selfServiceable: decodeBoolean(json["self_serviceable"], path, "self_serviceable"),
    };
  },

  serialize(value: AddOn): any {
    return {
      ...extraProperties(value, [
        "archived",
        "charge",
        "code",
        "createdAt",
        "description",
        "entitlements",
        "id",
        "maxInstances",
        "name",
        "selfServiceable",
      ]),
      archived: value.archived,
      charge: ChargeSerializer.serialize(value.charge),
      code: value.code,
      created_at: value.createdAt,
      description: value.description,
      entitlements: value.entitlements.map((item: any) =>
        EntitlementSerializer.serialize(item)
      ),
      id: AddOnIdSerializer.serialize(value.id),
      max_instances: value.maxInstances,
      name: value.name,
      self_serviceable: value.selfServiceable,
    };
  },
};
