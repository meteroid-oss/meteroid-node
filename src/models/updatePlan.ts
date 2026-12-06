// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type ListingPatch, ListingPatchSerializer } from "./listingPatch.js";
import { type PlanOfferInput, PlanOfferInputSerializer } from "./planOfferInput.js";
/**
 * A merge patch of the live fields; versions are written through the draft, the status by
 * `…/archive` and `…/unarchive`.
 */
export interface UpdatePlan {
  /** 4,096 characters at most; `null` clears it. */
  description?: string | null | undefined;
  /** Merged field by field into the plan's listing. */
  listing?: ListingPatch | null | undefined;
  /** 1 to 255 characters; it cannot be cleared. */
  name?: string | null | undefined;
  /**
   * Its start offer, on every version at once: its own (`own`, what is left out kept), a
   * catalog offer (`catalog`); `null` removes it.
   */
  offer?: PlanOfferInput | null | undefined;
  /**
   * The resource type its subscriptions are for, by code or id; `null`: the customer. A plan
   * sold for a type carries no rows across all resources.
   */
  soldFor?: string | null | undefined;
}

/** Converts `UpdatePlan` values from (`parse`) and to (`serialize`) their JSON form. */
export const UpdatePlanSerializer = {
  parse(json: any, path = "$"): UpdatePlan {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["description", "listing", "name", "offer", "sold_for"]),
      description:
        json["description"] != null
          ? decodeString(json["description"], path, "description")
          : json["description"],
      listing:
        json["listing"] != null
          ? ListingPatchSerializer.parse(json["listing"], decodePath(path, "listing"))
          : json["listing"],
      name:
        json["name"] != null ? decodeString(json["name"], path, "name") : json["name"],
      offer:
        json["offer"] != null
          ? PlanOfferInputSerializer.parse(json["offer"], decodePath(path, "offer"))
          : json["offer"],
      soldFor:
        json["sold_for"] != null
          ? decodeString(json["sold_for"], path, "sold_for")
          : json["sold_for"],
    };
  },

  serialize(value: UpdatePlan): any {
    return {
      ...extraProperties(value, ["description", "listing", "name", "offer", "soldFor"]),
      description: value.description,
      listing:
        value.listing != null
          ? ListingPatchSerializer.serialize(value.listing)
          : value.listing,
      name: value.name,
      offer:
        value.offer != null
          ? PlanOfferInputSerializer.serialize(value.offer)
          : value.offer,
      sold_for: value.soldFor,
    };
  },
};
