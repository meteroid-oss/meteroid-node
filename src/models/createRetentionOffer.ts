// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import {
  type RetentionOfferKindInput,
  RetentionOfferKindInputSerializer,
} from "./retentionOfferKindInput.js";
/**
 * A retention offer. Its kind names what it gives: `coupon` takes `coupon`, `plan_change` takes
 * `plan` and optionally `option`, `catalog_offer` takes `offer`, `contact` none of them.
 */
export interface CreateRetentionOffer {
  /** A discount coupon, live, by its id or its code. */
  coupon?: string | null | undefined;
  /** 1,000 characters at most; empty when left out. */
  description?: string | null | undefined;
  kind: RetentionOfferKindInput;
  /** An offer of the catalog, live, by its id or its code. */
  offer?: string | null | undefined;
  /** An option of the plan shown and sold, by alias. */
  option?: string | null | undefined;
  /** A plan with a published version, by its id or its code. */
  plan?: string | null | undefined;
  /** 1 to 120 characters. */
  title: string;
}

/** Converts `CreateRetentionOffer` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreateRetentionOfferSerializer = {
  parse(json: any, path = "$"): CreateRetentionOffer {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "coupon",
        "description",
        "kind",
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
      kind: RetentionOfferKindInputSerializer.parse(
        json["kind"],
        decodePath(path, "kind")
      ),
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
      title: decodeString(json["title"], path, "title"),
    };
  },

  serialize(value: CreateRetentionOffer): any {
    return {
      ...extraProperties(value, [
        "coupon",
        "description",
        "kind",
        "offer",
        "option",
        "plan",
        "title",
      ]),
      coupon: value.coupon,
      description: value.description,
      kind: RetentionOfferKindInputSerializer.serialize(value.kind),
      offer: value.offer,
      option: value.option,
      plan: value.plan,
      title: value.title,
    };
  },
};
