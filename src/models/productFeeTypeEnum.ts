// this file is @generated
import { decodeString } from "../decode.js";

export const ProductFeeTypeEnum = {
  Rate: "RATE",
  Slot: "SLOT",
  Capacity: "CAPACITY",
  Usage: "USAGE",
  ExtraRecurring: "EXTRA_RECURRING",
  OneTime: "ONE_TIME",
  Credit: "CREDIT",
} as const;
export type ProductFeeTypeEnum =
  (typeof ProductFeeTypeEnum)[keyof typeof ProductFeeTypeEnum];

/** Converts `ProductFeeTypeEnum` values from (`parse`) and to (`serialize`) their JSON form. */
export const ProductFeeTypeEnumSerializer = {
  parse(json: any, path = "$"): ProductFeeTypeEnum {
    return decodeString(json, path) as ProductFeeTypeEnum;
  },

  serialize(value: ProductFeeTypeEnum | (string & {})): any {
    return value;
  },
};
