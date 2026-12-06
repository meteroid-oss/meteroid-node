// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath, decodeString } from "../decode.js";
import { type OfferEligibility, OfferEligibilitySerializer } from "./offerEligibility.js";
import { type OfferGrantInput, OfferGrantInputSerializer } from "./offerGrantInput.js";
import { type OfferTrialInput, OfferTrialInputSerializer } from "./offerTrialInput.js";

export interface CreateOffer {
  /** Unique per tenant, immutable; the name's slug when left out. */
  code?: string | null | undefined;
  /** 1,000 characters at most. */
  description?: string | null | undefined;
  /** `{"once_per": "offer"}` when left out. */
  eligibility?: OfferEligibility | null | undefined;
  /** 50 at most. An offer gives a trial, grants or both. */
  grants?: OfferGrantInput[] | undefined;
  /** 1 to 200 characters. */
  name: string;
  /** Left out, the offer gives its grants only. */
  trial?: OfferTrialInput | null | undefined;
}

/** Converts `CreateOffer` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreateOfferSerializer = {
  parse(json: any, path = "$"): CreateOffer {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "code",
        "description",
        "eligibility",
        "grants",
        "name",
        "trial",
      ]),
      code:
        json["code"] != null ? decodeString(json["code"], path, "code") : json["code"],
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
          : undefined,
      name: decodeString(json["name"], path, "name"),
      trial:
        json["trial"] != null
          ? OfferTrialInputSerializer.parse(json["trial"], decodePath(path, "trial"))
          : json["trial"],
    };
  },

  serialize(value: CreateOffer): any {
    return {
      ...extraProperties(value, [
        "code",
        "description",
        "eligibility",
        "grants",
        "name",
        "trial",
      ]),
      code: value.code,
      description: value.description,
      eligibility:
        value.eligibility != null
          ? OfferEligibilitySerializer.serialize(value.eligibility)
          : value.eligibility,
      grants:
        value.grants != null
          ? value.grants.map((item: any) => OfferGrantInputSerializer.serialize(item))
          : undefined,
      name: value.name,
      trial:
        value.trial != null
          ? OfferTrialInputSerializer.serialize(value.trial)
          : value.trial,
    };
  },
};
