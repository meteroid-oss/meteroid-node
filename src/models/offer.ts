// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeDateTime,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type OfferEligibility, OfferEligibilitySerializer } from "./offerEligibility.js";
import { type OfferGrant, OfferGrantSerializer } from "./offerGrant.js";
import { type OfferId, OfferIdSerializer } from "./offerId.js";
import { type OfferTrial, OfferTrialSerializer } from "./offerTrial.js";
import { type OfferUsedBy, OfferUsedBySerializer } from "./offerUsedBy.js";
/**
 * An offer: what a subscription is given beside its plan, a trial, grants or both. Its edits
 * reach the subscriptions given it later; those given it keep what they were given.
 */
export interface Offer {
  archived: boolean;
  archivedAt: Date | null;
  /**
   * A catalog offer, listed and named by its code or id; `false`: a plan's own start offer, or
   * a discount coupon's, edited on its plan or coupon.
   */
  catalog: boolean;
  /**
   * Unique per tenant, immutable; paths and every body naming an offer take it in place of
   * the id.
   */
  code: string;
  createdAt: Date;
  description: string | null;
  eligibility: OfferEligibility;
  /** In the order they were written. */
  grants: OfferGrant[];
  id: OfferId;
  name: string;
  /** `null`: it gives its grants only. */
  trial: OfferTrial | null;
  updatedAt: Date;
  usedBy: OfferUsedBy;
}

/** Converts `Offer` values from (`parse`) and to (`serialize`) their JSON form. */
export const OfferSerializer = {
  parse(json: any, path = "$"): Offer {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "archived",
        "archived_at",
        "catalog",
        "code",
        "created_at",
        "description",
        "eligibility",
        "grants",
        "id",
        "name",
        "trial",
        "updated_at",
        "used_by",
      ]),
      archived: decodeBoolean(json["archived"], path, "archived"),
      archivedAt:
        json["archived_at"] != null
          ? decodeDateTime(json["archived_at"], path, "archived_at")
          : json["archived_at"],
      catalog: decodeBoolean(json["catalog"], path, "catalog"),
      code: decodeString(json["code"], path, "code"),
      createdAt: decodeDateTime(json["created_at"], path, "created_at"),
      description:
        json["description"] != null
          ? decodeString(json["description"], path, "description")
          : json["description"],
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
      updatedAt: decodeDateTime(json["updated_at"], path, "updated_at"),
      usedBy: OfferUsedBySerializer.parse(json["used_by"], decodePath(path, "used_by")),
    };
  },

  serialize(value: Offer): any {
    return {
      ...extraProperties(value, [
        "archived",
        "archivedAt",
        "catalog",
        "code",
        "createdAt",
        "description",
        "eligibility",
        "grants",
        "id",
        "name",
        "trial",
        "updatedAt",
        "usedBy",
      ]),
      archived: value.archived,
      archived_at: value.archivedAt,
      catalog: value.catalog,
      code: value.code,
      created_at: value.createdAt,
      description: value.description,
      eligibility: OfferEligibilitySerializer.serialize(value.eligibility),
      grants: value.grants.map((item: any) => OfferGrantSerializer.serialize(item)),
      id: OfferIdSerializer.serialize(value.id),
      name: value.name,
      trial:
        value.trial != null ? OfferTrialSerializer.serialize(value.trial) : value.trial,
      updated_at: value.updatedAt,
      used_by: OfferUsedBySerializer.serialize(value.usedBy),
    };
  },
};
