// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/**
 * A merge patch of a retention offer: a field left out is unchanged, `null` clears it
 * (`description`, `option`). Its kind is fixed: a field of another kind is refused.
 */
export interface UpdateRetentionOffer {
  coupon?: string | null | undefined;
  description?: string | null | undefined;
  offer?: string | null | undefined;
  option?: string | null | undefined;
  plan?: string | null | undefined;
  title?: string | null | undefined;
}

/** Converts `UpdateRetentionOffer` values from (`parse`) and to (`serialize`) their JSON form. */
export const UpdateRetentionOfferSerializer = {
  parse(json: any, path = "$"): UpdateRetentionOffer {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "coupon",
        "description",
        "offer",
        "option",
        "plan",
        "title",
      ]),
      coupon:
        json["coupon"] != null
          ? decodeString(json["coupon"], path, "coupon")
          : json["coupon"],
      description:
        json["description"] != null
          ? decodeString(json["description"], path, "description")
          : json["description"],
      offer:
        json["offer"] != null
          ? decodeString(json["offer"], path, "offer")
          : json["offer"],
      option:
        json["option"] != null
          ? decodeString(json["option"], path, "option")
          : json["option"],
      plan:
        json["plan"] != null ? decodeString(json["plan"], path, "plan") : json["plan"],
      title:
        json["title"] != null
          ? decodeString(json["title"], path, "title")
          : json["title"],
    };
  },

  serialize(value: UpdateRetentionOffer): any {
    return {
      ...extraProperties(value, [
        "coupon",
        "description",
        "offer",
        "option",
        "plan",
        "title",
      ]),
      coupon: value.coupon,
      description: value.description,
      offer: value.offer,
      option: value.option,
      plan: value.plan,
      title: value.title,
    };
  },
};
