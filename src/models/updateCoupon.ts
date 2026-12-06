// this file is @generated
import { extraProperties } from "../json.js";
import { decodeDateTime, decodeObject, decodePath, decodeString } from "../decode.js";
import {
  type CouponAppliesToPatch,
  CouponAppliesToPatchSerializer,
} from "./couponAppliesToPatch.js";
import { type CouponDiscount, CouponDiscountSerializer } from "./couponDiscount.js";
import {
  type CouponEligibility,
  CouponEligibilitySerializer,
} from "./couponEligibility.js";
import { type DurationInput, DurationInputSerializer } from "./durationInput.js";
/**
 * A merge patch: a field left out is unchanged, `null` clears it. The code, the redemption
 * limit and `reusable` never change. A coupon with a discount takes `discount` (replaced whole,
 * never switching between promotional credit and an invoice discount) and `duration`; a coupon
 * giving an offer takes `offer`.
 */
export interface UpdateCoupon {
  appliesTo?: CouponAppliesToPatch | null | undefined;
  description?: string | null | undefined;
  discount?: CouponDiscount | null | undefined;
  /** `forever` or `months`; past redemptions keep theirs. */
  duration?: DurationInput | null | undefined;
  eligibility?: CouponEligibility | null | undefined;
  expiresAt?: Date | null | undefined;
  /**
   * The catalog offer it gives from its next redemption, by code or id; past redemptions keep
   * what they were given.
   */
  offer?: string | null | undefined;
  validFrom?: Date | null | undefined;
}

/** Converts `UpdateCoupon` values from (`parse`) and to (`serialize`) their JSON form. */
export const UpdateCouponSerializer = {
  parse(json: any, path = "$"): UpdateCoupon {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "applies_to",
        "description",
        "discount",
        "duration",
        "eligibility",
        "expires_at",
        "offer",
        "valid_from",
      ]),
      appliesTo:
        json["applies_to"] != null
          ? CouponAppliesToPatchSerializer.parse(
              json["applies_to"],
              decodePath(path, "applies_to")
            )
          : json["applies_to"],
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
      validFrom:
        json["valid_from"] != null
          ? decodeDateTime(json["valid_from"], path, "valid_from")
          : json["valid_from"],
    };
  },

  serialize(value: UpdateCoupon): any {
    return {
      ...extraProperties(value, [
        "appliesTo",
        "description",
        "discount",
        "duration",
        "eligibility",
        "expiresAt",
        "offer",
        "validFrom",
      ]),
      applies_to:
        value.appliesTo != null
          ? CouponAppliesToPatchSerializer.serialize(value.appliesTo)
          : value.appliesTo,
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
      valid_from: value.validFrom,
    };
  },
};
