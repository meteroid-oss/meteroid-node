// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** A catalog offer as the plan's start offer, edited in the catalog. */
export interface PlanCatalogOffer {
  /** The catalog offer, by code or id. */
  offer: string;
  /** `catalog`: names this variant of `PlanOfferInput`. */
  type: "catalog";
}

/** Converts `PlanCatalogOffer` values from (`parse`) and to (`serialize`) their JSON form. */
export const PlanCatalogOfferSerializer = {
  parse(json: any, path = "$"): PlanCatalogOffer {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["offer", "type"]),
      offer: decodeString(json["offer"], path, "offer"),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "catalog")
          : "catalog",
    };
  },

  serialize(value: PlanCatalogOffer): any {
    return {
      ...extraProperties(value, ["offer", "type"]),
      offer: value.offer,
      type: value.type ?? "catalog",
    };
  },
};
