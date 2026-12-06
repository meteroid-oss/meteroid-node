// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath, decodeString } from "../decode.js";
import { type OfferEligibility, OfferEligibilitySerializer } from "./offerEligibility.js";
import { type OfferGrantInput, OfferGrantInputSerializer } from "./offerGrantInput.js";
import { type OfferTrialPatch, OfferTrialPatchSerializer } from "./offerTrialPatch.js";
/**
 * A merge patch of a catalog offer: a field left out is unchanged, `null` clears it
 * (`description`, `trial`); `grants` sent replaces them all.
 */
export interface UpdateOffer {
  description?: string | null | undefined;
  eligibility?: OfferEligibility | null | undefined;
  grants?: OfferGrantInput[] | null | undefined;
  name?: string | null | undefined;
  trial?: OfferTrialPatch | null | undefined;
}

/** Converts `UpdateOffer` values from (`parse`) and to (`serialize`) their JSON form. */
export const UpdateOfferSerializer = {
  parse(json: any, path = "$"): UpdateOffer {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["description", "eligibility", "grants", "name", "trial"]),
      description:
        json["description"] != null
          ? decodeString(json["description"], path, "description")
          : json["description"],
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
      name:
        json["name"] != null ? decodeString(json["name"], path, "name") : json["name"],
      trial:
        json["trial"] != null
          ? OfferTrialPatchSerializer.parse(json["trial"], decodePath(path, "trial"))
          : json["trial"],
    };
  },

  serialize(value: UpdateOffer): any {
    return {
      ...extraProperties(value, [
        "description",
        "eligibility",
        "grants",
        "name",
        "trial",
      ]),
      description: value.description,
      eligibility:
        value.eligibility != null
          ? OfferEligibilitySerializer.serialize(value.eligibility)
          : value.eligibility,
      grants:
        value.grants != null
          ? value.grants.map((item: any) => OfferGrantInputSerializer.serialize(item))
          : value.grants,
      name: value.name,
      trial:
        value.trial != null
          ? OfferTrialPatchSerializer.serialize(value.trial)
          : value.trial,
    };
  },
};
