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
import { type DurationInput, DurationInputSerializer } from "./durationInput.js";
/**
 * A coupon to create: exactly one of `discount` and `offer`. Its code, what it gives, its
 * redemption limit and `reusable` never change after, but the offer a coupon gives.
 */
export interface CreateCoupon {
  /**
   * The plans and add-ons it may be redeemed with; anything when left out. A coupon giving
   * an offer is scoped to plans only.
   */
  appliesTo?: CouponAppliesTo | undefined;
  /** 1 to 64 ASCII letters, digits, `-` or `_`, unique among live coupons ignoring case. */
  code: string;
  description?: string | null | undefined;
  /** Its own discount or promotional credit. */
  discount?: CouponDiscount | null | undefined;
  /**
   * With a discount: `forever` when left out, else `months`. Promotional credit and a coupon
   * giving an offer take none.
   */
  duration?: DurationInput | null | undefined;
  /** Who may redeem it; anyone with the code when left out. */
  eligibility?: CouponEligibility | null | undefined;
  /** Not redeemable from then on. */
  expiresAt?: Date | null | undefined;
  /** The catalog offer it gives, by code or id: live, not archived. */
  offer?: string | null | undefined;
  /** How many subscriptions may redeem it, 1 at least; no limit when left out. */
  redemptionLimit?: number | null | undefined;
  /** Never on promotional credit, nor on a coupon giving an offer that gives credit. */
  reusable?: boolean | undefined;
  /** Not redeemable before; before `expires_at` when both are sent. */
  validFrom?: Date | null | undefined;
}

/** Converts `CreateCoupon` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreateCouponSerializer = {
  parse(json: any, path = "$"): CreateCoupon {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "applies_to",
        "code",
        "description",
        "discount",
        "duration",
        "eligibility",
        "expires_at",
        "offer",
        "redemption_limit",
        "reusable",
        "valid_from",
      ]),
      appliesTo:
        json["applies_to"] != null
          ? CouponAppliesToSerializer.parse(
              json["applies_to"],
              decodePath(path, "applies_to")
            )
          : undefined,
      code: decodeString(json["code"], path, "code"),
      description:
        json["description"] != null
          ? decodeString(json["description"], path, "description")
          : json["description"],
      discount:
        json["discount"] != null
          ? CouponDiscountSerializer.parse(json["discount"], decodePath(path, "discount"))
          : json["discount"],
      duration:
        json["duration"] != null
          ? DurationInputSerializer.parse(json["duration"], decodePath(path, "duration"))
          : json["duration"],
      eligibility:
        json["eligibility"] != null
          ? CouponEligibilitySerializer.parse(
              json["eligibility"],
              decodePath(path, "eligibility")
            )
          : json["eligibility"],
      expiresAt:
        json["expires_at"] != null
          ? decodeDateTime(json["expires_at"], path, "expires_at")
          : json["expires_at"],
      offer:
        json["offer"] != null
          ? decodeString(json["offer"], path, "offer")
          : json["offer"],
      redemptionLimit:
        json["redemption_limit"] != null
          ? decodeInteger(json["redemption_limit"], path, "redemption_limit")
          : json["redemption_limit"],
      reusable:
        json["reusable"] != null
          ? decodeBoolean(json["reusable"], path, "reusable")
          : undefined,
      validFrom:
        json["valid_from"] != null
          ? decodeDateTime(json["valid_from"], path, "valid_from")
          : json["valid_from"],
    };
  },

  serialize(value: CreateCoupon): any {
    return {
      ...extraProperties(value, [
        "appliesTo",
        "code",
        "description",
        "discount",
        "duration",
        "eligibility",
        "expiresAt",
        "offer",
        "redemptionLimit",
        "reusable",
        "validFrom",
      ]),
      applies_to:
        value.appliesTo != null
          ? CouponAppliesToSerializer.serialize(value.appliesTo)
          : undefined,
      code: value.code,
      description: value.description,
      discount:
        value.discount != null
          ? CouponDiscountSerializer.serialize(value.discount)
          : value.discount,
      duration:
        value.duration != null
          ? DurationInputSerializer.serialize(value.duration)
          : value.duration,
      eligibility:
        value.eligibility != null
          ? CouponEligibilitySerializer.serialize(value.eligibility)
          : value.eligibility,
      expires_at: value.expiresAt,
      offer: value.offer,
      redemption_limit: value.redemptionLimit,
      reusable: value.reusable,
      valid_from: value.validFrom,
    };
  },
};
