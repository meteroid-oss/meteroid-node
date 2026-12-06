// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeInteger,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type SpendLimitAction, SpendLimitActionSerializer } from "./spendLimitAction.js";
import { type SpendLimitSetBy, SpendLimitSetBySerializer } from "./spendLimitSetBy.js";
/** A spend limit to set on the customer. */
export interface CreateSpendLimit {
  /** `notify` when left out. */
  action?: SpendLimitAction | null | undefined;
  /** In minor units of the currency. */
  amount: number;
  /**
   * An ISO 4217 currency the customer is billed in. A customer has one live limit per
   * currency set by you, and one set by the customer.
   */
  currency: string;
  /**
   * Whether the customer receives its alerts by email; by default, only for a limit
   * `set_by` the customer.
   */
  notifyCustomer?: boolean | null | undefined;
  /**
   * `tenant` when left out; `customer` sets it on the customer's behalf, as if from the
   * portal, so they can change it there.
   */
  setBy?: SpendLimitSetBy | null | undefined;
  /**
   * Whole percents of the amount (1 to 1000, at most 10); 50, 80 and 100 when left out.
   * Reaching the amount always sends an alert.
   */
  thresholdPercents?: string[] | null | undefined;
}

/** Converts `CreateSpendLimit` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreateSpendLimitSerializer = {
  parse(json: any, path = "$"): CreateSpendLimit {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "action",
        "amount",
        "currency",
        "notify_customer",
        "set_by",
        "threshold_percents",
      ]),
      action:
        json["action"] != null
          ? SpendLimitActionSerializer.parse(json["action"], decodePath(path, "action"))
          : json["action"],
      amount: decodeInteger(json["amount"], path, "amount"),
      currency: decodeString(json["currency"], path, "currency"),
      notifyCustomer:
        json["notify_customer"] != null
          ? decodeBoolean(json["notify_customer"], path, "notify_customer")
          : json["notify_customer"],
      setBy:
        json["set_by"] != null
          ? SpendLimitSetBySerializer.parse(json["set_by"], decodePath(path, "set_by"))
          : json["set_by"],
      thresholdPercents:
        json["threshold_percents"] != null
          ? decodeList(
              json["threshold_percents"],
              path,
              "threshold_percents",
              (item: any, p: string, i: number) => decodeString(item, p, i)
            )
          : json["threshold_percents"],
    };
  },

  serialize(value: CreateSpendLimit): any {
    return {
      ...extraProperties(value, [
        "action",
        "amount",
        "currency",
        "notifyCustomer",
        "setBy",
        "thresholdPercents",
      ]),
      action:
        value.action != null
          ? SpendLimitActionSerializer.serialize(value.action)
          : value.action,
      amount: value.amount,
      currency: value.currency,
      notify_customer: value.notifyCustomer,
      set_by:
        value.setBy != null
          ? SpendLimitSetBySerializer.serialize(value.setBy)
          : value.setBy,
      threshold_percents: value.thresholdPercents,
    };
  },
};
