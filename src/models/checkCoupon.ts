// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeList, decodeObject, decodeString } from "../decode.js";
/**
 * What a code is checked for. With `subscription`, its redemption on that running subscription;
 * else with `plan`, a new subscription's; else the code alone, and the customer's when named.
 */
export interface CheckCoupon {
  /** The add-ons bought with it, by code or id. */
  addOns?: string[] | undefined;
  /** ISO 4217; with `plan`, the currency the subscription would be sold in when left out. */
  currency?: string | null | undefined;
  /**
   * The customer redeeming it, by id or external id: its eligibility and its past
   * redemptions are checked.
   */
  customer?: string | null | undefined;
  /** With `plan`: the option sold, by alias. */
  option?: string | null | undefined;
  /** The plan of a new subscription, by code or id. */
  plan?: string | null | undefined;
  /**
   * A running subscription it would be redeemed on, by id or external id; its customer,
   * plan, currency and add-ons are the subscription's.
   */
  subscription?: string | null | undefined;
  /** With `plan`: a published version's number; the active one when left out. */
  version?: number | null | undefined;
}

/** Converts `CheckCoupon` values from (`parse`) and to (`serialize`) their JSON form. */
export const CheckCouponSerializer = {
  parse(json: any, path = "$"): CheckCoupon {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "add_ons",
        "currency",
        "customer",
        "option",
        "plan",
        "subscription",
        "version",
      ]),
      addOns:
        json["add_ons"] != null
          ? decodeList(
              json["add_ons"],
              path,
              "add_ons",
              (item: any, p: string, i: number) => decodeString(item, p, i)
            )
          : undefined,
      currency:
        json["currency"] != null
          ? decodeString(json["currency"], path, "currency")
          : json["currency"],
      customer:
        json["customer"] != null
          ? decodeString(json["customer"], path, "customer")
          : json["customer"],
      option:
        json["option"] != null
          ? decodeString(json["option"], path, "option")
          : json["option"],
      plan:
        json["plan"] != null ? decodeString(json["plan"], path, "plan") : json["plan"],
      subscription:
        json["subscription"] != null
          ? decodeString(json["subscription"], path, "subscription")
          : json["subscription"],
      version:
        json["version"] != null
          ? decodeInteger(json["version"], path, "version")
          : json["version"],
    };
  },

  serialize(value: CheckCoupon): any {
    return {
      ...extraProperties(value, [
        "addOns",
        "currency",
        "customer",
        "option",
        "plan",
        "subscription",
        "version",
      ]),
      add_ons: value.addOns,
      currency: value.currency,
      customer: value.customer,
      option: value.option,
      plan: value.plan,
      subscription: value.subscription,
      version: value.version,
    };
  },
};
