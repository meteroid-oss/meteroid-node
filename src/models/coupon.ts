// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeDateTime,
  decodeInteger,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type CouponAppliesTo, CouponAppliesToSerializer } from "./couponAppliesTo.js";
import { type CouponDiscount, CouponDiscountSerializer } from "./couponDiscount.js";
import {
  type CouponEligibility,
  CouponEligibilitySerializer,
} from "./couponEligibility.js";
import { type CouponId, CouponIdSerializer } from "./couponId.js";
import { type Duration, DurationSerializer } from "./duration.js";
import { type OfferRef, OfferRefSerializer } from "./offerRef.js";
/**
 * A code customers redeem: it gives its own discount or promotional credit, or a catalog offer,
 * fixed when it is created.
 */
export interface Coupon {
  /** The plans and add-ons it may be redeemed with. */
  appliesTo: CouponAppliesTo;
  /** Archived: no longer redeemable, its code free for a new coupon. */
  archived: boolean;
  /**
   * What customers redeem: exactly, else ignoring the case of ASCII letters when one live
   * coupon matches so. A promotional credit code is stored upper-case.
   */
  code: string;
  createdAt: Date;
  description?: string | undefined;
  /** Not redeemable until enabled again; its redemptions keep what they were given. */
  disabled: boolean;
  /** What it takes off; null for a coupon giving an offer. */
  discount: CouponDiscount | null;
  /**
   * How long it discounts a subscription it is redeemed on; null for promotional credit and a
   * coupon giving an offer (its grants have their windows).
   */
  duration: Duration | null;
  /** Absent: anyone with the code. */
  eligibility?: CouponEligibility | undefined;
  /**
   * Not redeemable from then on; its redemptions keep what they were given. Absent: it never
   * expires.
   */
  expiresAt?: Date | undefined;
  id: CouponId;
  /** Absent: never redeemed. */
  lastRedemptionAt?: Date | undefined;
  /** The catalog offer it gives; null for a coupon with a discount of its own. */
  offer: OfferRef | null;
  /** How many times it was redeemed. */
  redemptionCount: number;
  /** How many subscriptions may redeem it; none: no limit. */
  redemptionLimit?: number | undefined;
  /** One customer may redeem it more than once. */
  reusable: boolean;
  updatedAt: Date;
  /** Not redeemable before; none: from its creation. */
  validFrom?: Date | undefined;
}

/** Converts `Coupon` values from (`parse`) and to (`serialize`) their JSON form. */
export const CouponSerializer = {
  parse(json: any, path = "$"): Coupon {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "applies_to",
        "archived",
        "code",
        "created_at",
        "description",
        "disabled",
        "discount",
        "duration",
        "eligibility",
        "expires_at",
        "id",
        "last_redemption_at",
        "offer",
        "redemption_count",
        "redemption_limit",
        "reusable",
        "updated_at",
        "valid_from",
      ]),
      appliesTo: CouponAppliesToSerializer.parse(
        json["applies_to"],
        decodePath(path, "applies_to")
      ),
      archived: decodeBoolean(json["archived"], path, "archived"),
      code: decodeString(json["code"], path, "code"),
      createdAt: decodeDateTime(json["created_at"], path, "created_at"),
      description:
        json["description"] != null
          ? decodeString(json["description"], path, "description")
          : undefined,
      disabled: decodeBoolean(json["disabled"], path, "disabled"),
      discount:
        json["discount"] != null
          ? CouponDiscountSerializer.parse(json["discount"], decodePath(path, "discount"))
          : json["discount"],
      duration:
        json["duration"] != null
          ? DurationSerializer.parse(json["duration"], decodePath(path, "duration"))
          : json["duration"],
      eligibility:
        json["eligibility"] != null
          ? CouponEligibilitySerializer.parse(
              json["eligibility"],
              decodePath(path, "eligibility")
            )
          : undefined,
      expiresAt:
        json["expires_at"] != null
          ? decodeDateTime(json["expires_at"], path, "expires_at")
          : undefined,
      id: CouponIdSerializer.parse(json["id"], decodePath(path, "id")),
      lastRedemptionAt:
        json["last_redemption_at"] != null
          ? decodeDateTime(json["last_redemption_at"], path, "last_redemption_at")
          : undefined,
      offer:
        json["offer"] != null
          ? OfferRefSerializer.parse(json["offer"], decodePath(path, "offer"))
          : json["offer"],
      redemptionCount: decodeInteger(json["redemption_count"], path, "redemption_count"),
      redemptionLimit:
        json["redemption_limit"] != null
          ? decodeInteger(json["redemption_limit"], path, "redemption_limit")
          : undefined,
      reusable: decodeBoolean(json["reusable"], path, "reusable"),
      updatedAt: decodeDateTime(json["updated_at"], path, "updated_at"),
      validFrom:
        json["valid_from"] != null
          ? decodeDateTime(json["valid_from"], path, "valid_from")
          : undefined,
    };
  },

  serialize(value: Coupon): any {
    return {
      ...extraProperties(value, [
        "appliesTo",
        "archived",
        "code",
        "createdAt",
        "description",
        "disabled",
        "discount",
        "duration",
        "eligibility",
        "expiresAt",
        "id",
        "lastRedemptionAt",
        "offer",
        "redemptionCount",
        "redemptionLimit",
        "reusable",
        "updatedAt",
        "validFrom",
      ]),
      applies_to: CouponAppliesToSerializer.serialize(value.appliesTo),
      archived: value.archived,
      code: value.code,
      created_at: value.createdAt,
      description: value.description,
      disabled: value.disabled,
      discount:
        value.discount != null
          ? CouponDiscountSerializer.serialize(value.discount)
          : value.discount,
      duration:
        value.duration != null
          ? DurationSerializer.serialize(value.duration)
          : value.duration,
      eligibility:
        value.eligibility != null
          ? CouponEligibilitySerializer.serialize(value.eligibility)
          : undefined,
      expires_at: value.expiresAt,
      id: CouponIdSerializer.serialize(value.id),
      last_redemption_at: value.lastRedemptionAt,
      offer:
        value.offer != null ? OfferRefSerializer.serialize(value.offer) : value.offer,
      redemption_count: value.redemptionCount,
      redemption_limit: value.redemptionLimit,
      reusable: value.reusable,
      updated_at: value.updatedAt,
      valid_from: value.validFrom,
    };
  },
};
