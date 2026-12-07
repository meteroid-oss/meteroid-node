// this file is @generated
import { decodeString } from "../decode.js";
/** The resource a definition applies to. */
export const CustomPropertyEntity = {
  Customer: "customer",
  Subscription: "subscription",
  Invoice: "invoice",
  CreditNote: "credit_note",
  Quote: "quote",
  Feature: "feature",
} as const;
export type CustomPropertyEntity =
  | (typeof CustomPropertyEntity)[keyof typeof CustomPropertyEntity]
  | (string & {});

/** Converts `CustomPropertyEntity` values from (`parse`) and to (`serialize`) their JSON form. */
export const CustomPropertyEntitySerializer = {
  parse(json: any, path = "$"): CustomPropertyEntity {
    return decodeString(json, path);
  },

  serialize(value: CustomPropertyEntity): any {
    return value;
  },
};
