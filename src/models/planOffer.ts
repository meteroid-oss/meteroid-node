// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type OfferEligibility, OfferEligibilitySerializer } from "./offerEligibility.js";
import { type OfferGrant, OfferGrantSerializer } from "./offerGrant.js";
import { type OfferId, OfferIdSerializer } from "./offerId.js";
import { type OfferTrial, OfferTrialSerializer } from "./offerTrial.js";
/**
 * A plan's start offer: what a subscription created on the plan is given unless it asks
 * another offer or none, once per what `eligibility` says (R-188). It reads at
 * `GET /offers/{id}` too.
 */
export interface PlanOffer {
  /** A catalog offer the plan names; false for the plan's own. */
  catalog: boolean;
  /** Its code: a catalog offer's names it in `offer`. */
  code: string;
  eligibility: OfferEligibility;
  /** What it gives beside its trial. */
  grants: OfferGrant[];
  /** The offer's id. */
  id: OfferId;
  /** Its name. */
  name: string;
  /** Its trial; null when it gives none. */
  trial: OfferTrial | null;
}

/** Converts `PlanOffer` values from (`parse`) and to (`serialize`) their JSON form. */
export const PlanOfferSerializer = {
  parse(json: any, path = "$"): PlanOffer {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "catalog",
        "code",
        "eligibility",
        "grants",
        "id",
        "name",
        "trial",
      ]),
      catalog: decodeBoolean(json["catalog"], path, "catalog"),
      code: decodeString(json["code"], path, "code"),
      eligibility: OfferEligibilitySerializer.parse(
        json["eligibility"],
        decodePath(path, "eligibility")
      ),
      grants: decodeList(
        json["grants"],
        path,
        "grants",
        (item: any, p: string, i: number) =>
          OfferGrantSerializer.parse(item, decodePath(p, i))
      ),
      id: OfferIdSerializer.parse(json["id"], decodePath(path, "id")),
      name: decodeString(json["name"], path, "name"),
      trial:
        json["trial"] != null
          ? OfferTrialSerializer.parse(json["trial"], decodePath(path, "trial"))
          : json["trial"],
    };
  },

  serialize(value: PlanOffer): any {
    return {
      ...extraProperties(value, [
        "catalog",
        "code",
        "eligibility",
        "grants",
        "id",
        "name",
        "trial",
      ]),
      catalog: value.catalog,
      code: value.code,
      eligibility: OfferEligibilitySerializer.serialize(value.eligibility),
      grants: value.grants.map((item: any) => OfferGrantSerializer.serialize(item)),
      id: OfferIdSerializer.serialize(value.id),
      name: value.name,
      trial:
        value.trial != null ? OfferTrialSerializer.serialize(value.trial) : value.trial,
    };
  },
};
