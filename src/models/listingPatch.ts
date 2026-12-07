// this file is @generated
import { extraProperties } from "../json.js";
import { decodeBoolean, decodeInteger, decodeObject, decodeString } from "../decode.js";
/** A merge patch of the listing: a field left out is unchanged, `null` clears it. */
export interface ListingPatch {
  /** Where a sales-led plan's button leads. */
  contactUrl?: string | null | undefined;
  /** The label of the plan's button on the pricing page. */
  ctaLabel?: string | null | undefined;
  /** A sales-led plan's price stays off the page. */
  hidePrice?: boolean | null | undefined;
  /** Highlighted on the pricing page. */
  popular?: boolean | null | undefined;
  /** Sold by contacting sales: on the page, never self-serve. */
  salesLed?: boolean | null | undefined;
  /** Its rung on the self-serve ladder, 1 or more; `null` takes it off the ladder. */
  selfServeRank?: number | null | undefined;
  /** A line under the plan's name on the pricing page. */
  tagline?: string | null | undefined;
  /**
   * Left off pricing pages; still on the self-serve ladder, so its subscribers change plans as
   * before.
   */
  unlisted?: boolean | null | undefined;
}

/** Converts `ListingPatch` values from (`parse`) and to (`serialize`) their JSON form. */
export const ListingPatchSerializer = {
  parse(json: any, path = "$"): ListingPatch {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "contact_url",
        "cta_label",
        "hide_price",
        "popular",
        "sales_led",
        "self_serve_rank",
        "tagline",
        "unlisted",
      ]),
      contactUrl:
        json["contact_url"] != null
          ? decodeString(json["contact_url"], path, "contact_url")
          : json["contact_url"],
      ctaLabel:
        json["cta_label"] != null
          ? decodeString(json["cta_label"], path, "cta_label")
          : json["cta_label"],
      hidePrice:
        json["hide_price"] != null
          ? decodeBoolean(json["hide_price"], path, "hide_price")
          : json["hide_price"],
      popular:
        json["popular"] != null
          ? decodeBoolean(json["popular"], path, "popular")
          : json["popular"],
      salesLed:
        json["sales_led"] != null
          ? decodeBoolean(json["sales_led"], path, "sales_led")
          : json["sales_led"],
      selfServeRank:
        json["self_serve_rank"] != null
          ? decodeInteger(json["self_serve_rank"], path, "self_serve_rank")
          : json["self_serve_rank"],
      tagline:
        json["tagline"] != null
          ? decodeString(json["tagline"], path, "tagline")
          : json["tagline"],
      unlisted:
        json["unlisted"] != null
          ? decodeBoolean(json["unlisted"], path, "unlisted")
          : json["unlisted"],
    };
  },

  serialize(value: ListingPatch): any {
    return {
      ...extraProperties(value, [
        "contactUrl",
        "ctaLabel",
        "hidePrice",
        "popular",
        "salesLed",
        "selfServeRank",
        "tagline",
        "unlisted",
      ]),
      contact_url: value.contactUrl,
      cta_label: value.ctaLabel,
      hide_price: value.hidePrice,
      popular: value.popular,
      sales_led: value.salesLed,
      self_serve_rank: value.selfServeRank,
      tagline: value.tagline,
      unlisted: value.unlisted,
    };
  },
};
