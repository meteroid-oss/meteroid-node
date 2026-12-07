// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath, decodeString } from "../decode.js";
import {
  type CouponPropertyMatch,
  CouponPropertyMatchSerializer,
} from "./couponPropertyMatch.js";
/** Who may redeem it: every condition set must hold. */
export interface CouponEligibility {
  /** ISO 3166-1 alpha-2 of the customer's billing address; empty: any country. */
  countries?: string[] | undefined;
  /** Custom property values the customer holds, each condition holding; empty: any. */
  properties?: CouponPropertyMatch[] | undefined;
}

/** Converts `CouponEligibility` values from (`parse`) and to (`serialize`) their JSON form. */
export const CouponEligibilitySerializer = {
  parse(json: any, path = "$"): CouponEligibility {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["countries", "properties"]),
      countries:
        json["countries"] != null
          ? decodeList(
              json["countries"],
              path,
              "countries",
              (item: any, p: string, i: number) => decodeString(item, p, i)
            )
          : undefined,
      properties:
        json["properties"] != null
          ? decodeList(
              json["properties"],
              path,
              "properties",
              (item: any, p: string, i: number) =>
                CouponPropertyMatchSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
    };
  },

  serialize(value: CouponEligibility): any {
    return {
      ...extraProperties(value, ["countries", "properties"]),
      countries: value.countries,
      properties:
        value.properties != null
          ? value.properties.map((item: any) =>
              CouponPropertyMatchSerializer.serialize(item)
            )
          : undefined,
    };
  },
};
