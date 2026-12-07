// this file is @generated
import { extraProperties } from "../json.js";
import { decodeDateTime, decodeList, decodeObject, decodePath } from "../decode.js";
import { type OfferGrant, OfferGrantSerializer } from "./offerGrant.js";
import { type OfferRef, OfferRefSerializer } from "./offerRef.js";
/** What a quote's offer gives its subscription. */
export interface QuoteOfferGrants {
  /**
   * When they were frozen, as the quote was sent; absent on a draft, which reads the offer as
   * it stands.
   */
  frozenAt?: Date | undefined;
  /** Its grants, in the quote's currency. */
  grants: OfferGrant[];
  /** The offer given; absent when the plan has no start offer. */
  offer?: OfferRef | undefined;
}

/** Converts `QuoteOfferGrants` values from (`parse`) and to (`serialize`) their JSON form. */
export const QuoteOfferGrantsSerializer = {
  parse(json: any, path = "$"): QuoteOfferGrants {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["frozen_at", "grants", "offer"]),
      frozenAt:
        json["frozen_at"] != null
          ? decodeDateTime(json["frozen_at"], path, "frozen_at")
          : undefined,
      grants: decodeList(
        json["grants"],
        path,
        "grants",
        (item: any, p: string, i: number) =>
          OfferGrantSerializer.parse(item, decodePath(p, i))
      ),
      offer:
        json["offer"] != null
          ? OfferRefSerializer.parse(json["offer"], decodePath(path, "offer"))
          : undefined,
    };
  },

  serialize(value: QuoteOfferGrants): any {
    return {
      ...extraProperties(value, ["frozenAt", "grants", "offer"]),
      frozen_at: value.frozenAt,
      grants: value.grants.map((item: any) => OfferGrantSerializer.serialize(item)),
      offer: value.offer != null ? OfferRefSerializer.serialize(value.offer) : undefined,
    };
  },
};
