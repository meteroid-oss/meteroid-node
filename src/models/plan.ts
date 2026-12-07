// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeDateTime,
  decodeInteger,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type Listing, ListingSerializer } from "./listing.js";
import { type PlanId, PlanIdSerializer } from "./planId.js";
import { type PlanOffer, PlanOfferSerializer } from "./planOffer.js";
import { type PlanStatus, PlanStatusSerializer } from "./planStatus.js";
import { type PlanType, PlanTypeSerializer } from "./planType.js";
import { type PlanVersion, PlanVersionSerializer } from "./planVersion.js";
import { type ProductFamilyRef, ProductFamilyRefSerializer } from "./productFamilyRef.js";
import { type ResourceTypeRef, ResourceTypeRefSerializer } from "./resourceTypeRef.js";
/**
 * A plan: a price sheet sold in versions. Its live fields (name, description, listing) change
 * in place; what it bills is in its versions, written through a draft and published.
 */
export interface Plan {
  /** The number of the version new subscriptions get. */
  activeVersion?: number | undefined;
  /** `status` is `archived`, as every archivable resource says it. */
  archived: boolean;
  /** Unique per tenant, immutable; paths take it in place of the id. */
  code: string;
  /** When the plan was created. */
  createdAt: Date;
  /** What the plan is, in the tenant's words. */
  description?: string | undefined;
  /** The product family it is sold in. */
  family: ProductFamilyRef;
  /** A draft is being written: read it with `?version=draft`. */
  hasDraft: boolean;
  /** The plan's id, `plan_…`. */
  id: PlanId;
  /** How it reads on its family's pricing page and self-serve ladder. */
  listing: Listing;
  /** What a buyer reads, on the pricing page, the portal and invoices. */
  name: string;
  /**
   * Its start offer, the same on every version: a trial, grants or both; absent when it has
   * none.
   */
  offer?: PlanOffer | undefined;
  /** The resource type its subscriptions are for; none: the customer. */
  soldFor?: ResourceTypeRef | undefined;
  /** Draft, active, inactive or archived. */
  status: PlanStatus;
  /** Standard, free or custom. */
  type: PlanType;
  /** The version asked (`?version=`); left out of lists. */
  version?: PlanVersion | undefined;
}

/** Converts `Plan` values from (`parse`) and to (`serialize`) their JSON form. */
export const PlanSerializer = {
  parse(json: any, path = "$"): Plan {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "active_version",
        "archived",
        "code",
        "created_at",
        "description",
        "family",
        "has_draft",
        "id",
        "listing",
        "name",
        "offer",
        "sold_for",
        "status",
        "type",
        "version",
      ]),
      activeVersion:
        json["active_version"] != null
          ? decodeInteger(json["active_version"], path, "active_version")
          : undefined,
      archived: decodeBoolean(json["archived"], path, "archived"),
      code: decodeString(json["code"], path, "code"),
      createdAt: decodeDateTime(json["created_at"], path, "created_at"),
      description:
        json["description"] != null
          ? decodeString(json["description"], path, "description")
          : undefined,
      family: ProductFamilyRefSerializer.parse(
        json["family"],
        decodePath(path, "family")
      ),
      hasDraft: decodeBoolean(json["has_draft"], path, "has_draft"),
      id: PlanIdSerializer.parse(json["id"], decodePath(path, "id")),
      listing: ListingSerializer.parse(json["listing"], decodePath(path, "listing")),
      name: decodeString(json["name"], path, "name"),
      offer:
        json["offer"] != null
          ? PlanOfferSerializer.parse(json["offer"], decodePath(path, "offer"))
          : undefined,
      soldFor:
        json["sold_for"] != null
          ? ResourceTypeRefSerializer.parse(
              json["sold_for"],
              decodePath(path, "sold_for")
            )
          : undefined,
      status: PlanStatusSerializer.parse(json["status"], decodePath(path, "status")),
      type: PlanTypeSerializer.parse(json["type"], decodePath(path, "type")),
      version:
        json["version"] != null
          ? PlanVersionSerializer.parse(json["version"], decodePath(path, "version"))
          : undefined,
    };
  },

  serialize(value: Plan): any {
    return {
      ...extraProperties(value, [
        "activeVersion",
        "archived",
        "code",
        "createdAt",
        "description",
        "family",
        "hasDraft",
        "id",
        "listing",
        "name",
        "offer",
        "soldFor",
        "status",
        "type",
        "version",
      ]),
      active_version: value.activeVersion,
      archived: value.archived,
      code: value.code,
      created_at: value.createdAt,
      description: value.description,
      family: ProductFamilyRefSerializer.serialize(value.family),
      has_draft: value.hasDraft,
      id: PlanIdSerializer.serialize(value.id),
      listing: ListingSerializer.serialize(value.listing),
      name: value.name,
      offer: value.offer != null ? PlanOfferSerializer.serialize(value.offer) : undefined,
      sold_for:
        value.soldFor != null
          ? ResourceTypeRefSerializer.serialize(value.soldFor)
          : undefined,
      status: PlanStatusSerializer.serialize(value.status),
      type: PlanTypeSerializer.serialize(value.type),
      version:
        value.version != null
          ? PlanVersionSerializer.serialize(value.version)
          : undefined,
    };
  },
};
