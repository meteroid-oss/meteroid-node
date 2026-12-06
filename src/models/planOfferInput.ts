// this file is @generated
import { decodeObject } from "../decode.js";
import { type PlanCatalogOffer, PlanCatalogOfferSerializer } from "./planCatalogOffer.js";
import { type PlanOwnOffer, PlanOwnOfferSerializer } from "./planOwnOffer.js";

export interface PlanOfferInputOwn extends PlanOwnOffer {
  type: "own";
}
export interface PlanOfferInputCatalog extends PlanCatalogOffer {
  type: "catalog";
}

/** A plan's start offer written: its own, or a catalog offer. */
export type PlanOfferInput = PlanOfferInputOwn | PlanOfferInputCatalog;

/** Converts `PlanOfferInput` values from (`parse`) and to (`serialize`) their JSON form. */
export const PlanOfferInputSerializer = {
  parse(json: any, path = "$"): PlanOfferInput {
    decodeObject(json, path);
    switch (json["type"]) {
      case "own":
        return {
          ...PlanOwnOfferSerializer.parse(json, path),
          type: "own",
        };
      case "catalog":
        return {
          ...PlanCatalogOfferSerializer.parse(json, path),
          type: "catalog",
        };
      default:
        // A variant added to the API after this SDK was generated, kept as received.
        return json;
    }
  },

  serialize(value: PlanOfferInput): any {
    switch (value.type) {
      case "own":
        return {
          ...PlanOwnOfferSerializer.serialize(value),
          type: "own",
        };
      case "catalog":
        return {
          ...PlanCatalogOfferSerializer.serialize(value),
          type: "catalog",
        };
      default:
        return value;
    }
  },
};
