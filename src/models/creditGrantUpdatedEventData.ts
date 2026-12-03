// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeDateTime,
  decodeInteger,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type CreditAppliesTo, CreditAppliesToSerializer } from "./creditAppliesTo.js";
import { type CreditGrantId, CreditGrantIdSerializer } from "./creditGrantId.js";
import { type CustomerId, CustomerIdSerializer } from "./customerId.js";
/**
 * A credit grant not in effect yet was dated again (the trial its offer counts from moved): its
 * dates now. No credit moved.
 */
export interface CreditGrantUpdatedEventData {
  /** The products whose charges the grant pays; empty when it pays every product. */
  applicableProductIds: string[];
  /** What the grant pays: ALL any charge, USAGE only usage charges. */
  appliesTo: CreditAppliesTo | (string & {});
  creditGrantId: CreditGrantId;
  /** The credit unit (its code) the grant is in; absent for a currency. */
  creditUnit?: string | null | undefined;
  /** Decimal places of `credit_unit`. */
  creditUnitPrecision?: number | null | undefined;
  /** Absent when the grant is in a credit unit. */
  currency?: string | null | undefined;
  customerId: CustomerId;
  /** When the grant's credit becomes usable. */
  effectiveAt: Date;
  /** When its credit expires; null when it never does. */
  expiresAt?: Date | null | undefined;
  /**
   * The subscription the grant belongs to: it pays only that subscription's charges. Null when
   * it pays any of the customer's subscriptions.
   */
  subscriptionId?: string | null | undefined;
}

/** Converts `CreditGrantUpdatedEventData` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreditGrantUpdatedEventDataSerializer = {
  parse(json: any, path = "$"): CreditGrantUpdatedEventData {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "applicable_product_ids",
        "applies_to",
        "credit_grant_id",
        "credit_unit",
        "credit_unit_precision",
        "currency",
        "customer_id",
        "effective_at",
        "expires_at",
        "subscription_id",
      ]),
      applicableProductIds: decodeList(
        json["applicable_product_ids"],
        path,
        "applicable_product_ids",
        (item: any, p: string, i: number) => decodeString(item, p, i)
      ),
      appliesTo: CreditAppliesToSerializer.parse(
        json["applies_to"],
        decodePath(path, "applies_to")
      ),
      creditGrantId: CreditGrantIdSerializer.parse(
        json["credit_grant_id"],
        decodePath(path, "credit_grant_id")
      ),
      creditUnit:
        json["credit_unit"] != null
          ? decodeString(json["credit_unit"], path, "credit_unit")
          : json["credit_unit"],
      creditUnitPrecision:
        json["credit_unit_precision"] != null
          ? decodeInteger(json["credit_unit_precision"], path, "credit_unit_precision")
          : json["credit_unit_precision"],
      currency:
        json["currency"] != null
          ? decodeString(json["currency"], path, "currency")
          : json["currency"],
      customerId: CustomerIdSerializer.parse(
        json["customer_id"],
        decodePath(path, "customer_id")
      ),
      effectiveAt: decodeDateTime(json["effective_at"], path, "effective_at"),
      expiresAt:
        json["expires_at"] != null
          ? decodeDateTime(json["expires_at"], path, "expires_at")
          : json["expires_at"],
      subscriptionId:
        json["subscription_id"] != null
          ? decodeString(json["subscription_id"], path, "subscription_id")
          : json["subscription_id"],
    };
  },

  serialize(value: CreditGrantUpdatedEventData): any {
    return {
      ...extraProperties(value, [
        "applicableProductIds",
        "appliesTo",
        "creditGrantId",
        "creditUnit",
        "creditUnitPrecision",
        "currency",
        "customerId",
        "effectiveAt",
        "expiresAt",
        "subscriptionId",
      ]),
      applicable_product_ids: value.applicableProductIds,
      applies_to: CreditAppliesToSerializer.serialize(value.appliesTo),
      credit_grant_id: CreditGrantIdSerializer.serialize(value.creditGrantId),
      credit_unit: value.creditUnit,
      credit_unit_precision: value.creditUnitPrecision,
      currency: value.currency,
      customer_id: CustomerIdSerializer.serialize(value.customerId),
      effective_at: value.effectiveAt,
      expires_at: value.expiresAt,
      subscription_id: value.subscriptionId,
    };
  },
};
