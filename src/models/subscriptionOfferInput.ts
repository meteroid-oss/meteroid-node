// this file is @generated
import { decodeObject } from "../decode.js";
import { type NamedOffer, NamedOfferSerializer } from "./namedOffer.js";
import { type NoOffer, NoOfferSerializer } from "./noOffer.js";
import { type OfferOfThePlan, OfferOfThePlanSerializer } from "./offerOfThePlan.js";

export interface SubscriptionOfferInputPlan extends OfferOfThePlan {
  type: "plan";
}
export interface SubscriptionOfferInputNone extends NoOffer {
  type: "none";
}
export interface SubscriptionOfferInputOffer extends NamedOffer {
  type: "offer";
}

/**
 * What a new subscription is given beside its plan: the plan's start offer, none, or a catalog
 * offer. Left out: the plan's start offer, nothing when the customer already had it. Its trial
 * is the offer's unless `trial` asks none or its own.
 */
export type SubscriptionOfferInput =
  | SubscriptionOfferInputPlan
  | SubscriptionOfferInputNone
  | SubscriptionOfferInputOffer;

/** Converts `SubscriptionOfferInput` values from (`parse`) and to (`serialize`) their JSON form. */
export const SubscriptionOfferInputSerializer = {
  parse(json: any, path = "$"): SubscriptionOfferInput {
    decodeObject(json, path);
    switch (json["type"]) {
      case "plan":
        return {
          ...OfferOfThePlanSerializer.parse(json, path),
          type: "plan",
        };
      case "none":
        return {
          ...NoOfferSerializer.parse(json, path),
          type: "none",
        };
      case "offer":
        return {
          ...NamedOfferSerializer.parse(json, path),
          type: "offer",
        };
      default:
        // A variant added to the API after this SDK was generated, kept as received.
        return json;
    }
  },

  serialize(value: SubscriptionOfferInput): any {
    switch (value.type) {
      case "plan":
        return {
          ...OfferOfThePlanSerializer.serialize(value),
          type: "plan",
        };
      case "none":
        return {
          ...NoOfferSerializer.serialize(value),
          type: "none",
        };
      case "offer":
        return {
          ...NamedOfferSerializer.serialize(value),
          type: "offer",
        };
      default:
        return value;
    }
  },
};
