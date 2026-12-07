// this file is @generated
import { extraProperties } from "../json.js";
import { decodeBoolean, decodeInteger, decodeObject, decodeString } from "../decode.js";
/**
 * How the plan reads on its product family's pricing page and self-serve ladder. Live, never
 * versioned.
 */
export interface Listing {
  /** Where a sales-led plan's button leads. */
  contactUrl?: string | undefined;
  /** The label of the plan's button on the pricing page; none: the page's default. */
  ctaLabel?: string | undefined;
  /** A sales-led plan's price stays off the page. */
  hidePrice: boolean;
  /** Highlighted on the pricing page. */
  popular: boolean;
  /** Sold by contacting sales: on the page, never self-serve. */
  salesLed: boolean;
  /**
   * Its rung on the self-serve ladder (1 first), the family's pricing page; none: not offered
   * self-serve, nor on the page.
   */
  selfServeRank?: number | undefined;
  /** A line under the plan's name on the pricing page. */
  tagline?: string | undefined;
  /**
   * Left off pricing pages; still on the self-serve ladder, so its subscribers change plans as
   * before.
   */
  unlisted: boolean;
}

/** Converts `Listing` values from (`parse`) and to (`serialize`) their JSON form. */
export const ListingSerializer = {
  parse(json: any, path = "$"): Listing {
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
          : undefined,
      ctaLabel:
        json["cta_label"] != null
          ? decodeString(json["cta_label"], path, "cta_label")
          : undefined,
      hidePrice: decodeBoolean(json["hide_price"], path, "hide_price"),
      popular: decodeBoolean(json["popular"], path, "popular"),
      salesLed: decodeBoolean(json["sales_led"], path, "sales_led"),
      selfServeRank:
        json["self_serve_rank"] != null
          ? decodeInteger(json["self_serve_rank"], path, "self_serve_rank")
          : undefined,
      tagline:
        json["tagline"] != null
          ? decodeString(json["tagline"], path, "tagline")
          : undefined,
      unlisted: decodeBoolean(json["unlisted"], path, "unlisted"),
    };
  },

  serialize(value: Listing): any {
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
