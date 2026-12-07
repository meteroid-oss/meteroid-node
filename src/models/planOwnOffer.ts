// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath, decodeString } from "../decode.js";
import { type OfferEligibility, OfferEligibilitySerializer } from "./offerEligibility.js";
import { type OfferGrantInput, OfferGrantInputSerializer } from "./offerGrantInput.js";
import { type OfferTrialInput, OfferTrialInputSerializer } from "./offerTrialInput.js";
/**
 * The plan's own start offer, written: each of `trial`, `grants` and `eligibility` left out is
 * kept as it is (an eligibility alone keeps the grants and their ids). With neither a trial nor
 * a grant once written, the plan has no start offer. Shared with other plans, it is copied to
 * this one.
 */
export interface PlanOwnOffer {
  /** Whom it is given once; `product_family` for a new start offer. */
  eligibility?: OfferEligibility | null | undefined;
  /** Replaces its grants, 50 at most; `[]` removes them. */
  grants?: OfferGrantInput[] | null | undefined;
  /** Its trial; `null` removes it. */
  trial?: OfferTrialInput | null | undefined;
  /** `own`: names this variant of `PlanOfferInput`. */
  type: "own";
}

/** Converts `PlanOwnOffer` values from (`parse`) and to (`serialize`) their JSON form. */
export const PlanOwnOfferSerializer = {
  parse(json: any, path = "$"): PlanOwnOffer {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["eligibility", "grants", "trial", "type"]),
      eligibility:
        json["eligibility"] != null
          ? OfferEligibilitySerializer.parse(
              json["eligibility"],
              decodePath(path, "eligibility")
            )
          : json["eligibility"],
      grants:
        json["grants"] != null
          ? decodeList(
              json["grants"],
              path,
              "grants",
              (item: any, p: string, i: number) =>
                OfferGrantInputSerializer.parse(item, decodePath(p, i))
            )
          : json["grants"],
      trial:
        json["trial"] != null
          ? OfferTrialInputSerializer.parse(json["trial"], decodePath(path, "trial"))
          : json["trial"],
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "own")
          : "own",
    };
  },

  serialize(value: PlanOwnOffer): any {
    return {
      ...extraProperties(value, ["eligibility", "grants", "trial", "type"]),
      eligibility:
        value.eligibility != null
          ? OfferEligibilitySerializer.serialize(value.eligibility)
          : value.eligibility,
      grants:
        value.grants != null
          ? value.grants.map((item: any) => OfferGrantInputSerializer.serialize(item))
          : value.grants,
      trial:
        value.trial != null
          ? OfferTrialInputSerializer.serialize(value.trial)
          : value.trial,
      type: value.type ?? "own",
    };
  },
};
