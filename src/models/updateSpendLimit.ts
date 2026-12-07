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
/**
 * A merge patch of the amount, the thresholds, the action or `notify_customer`; the currency
 * and `set_by` are fixed at creation. No field can be removed (`null`).
 */
export interface UpdateSpendLimit {
  action?: SpendLimitAction | null | undefined;
  /** In minor units of the limit's currency. */
  amount?: number | null | undefined;
  /**
   * Required: the `version` you read. A limit changed since (by the customer, from the
   * portal) is refused with 409.
   */
  expectedVersion?: number | null | undefined;
  notifyCustomer?: boolean | null | undefined;
  /** Whole percents of the amount (1 to 1000, at most 10), replacing the list. */
  thresholdPercents?: string[] | null | undefined;
}

/** Converts `UpdateSpendLimit` values from (`parse`) and to (`serialize`) their JSON form. */
export const UpdateSpendLimitSerializer = {
  parse(json: any, path = "$"): UpdateSpendLimit {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "action",
        "amount",
        "expected_version",
        "notify_customer",
        "threshold_percents",
      ]),
      action:
        json["action"] != null
          ? SpendLimitActionSerializer.parse(json["action"], decodePath(path, "action"))
          : json["action"],
      amount:
        json["amount"] != null
          ? decodeInteger(json["amount"], path, "amount")
          : json["amount"],
      expectedVersion:
        json["expected_version"] != null
          ? decodeInteger(json["expected_version"], path, "expected_version")
          : json["expected_version"],
      notifyCustomer:
        json["notify_customer"] != null
          ? decodeBoolean(json["notify_customer"], path, "notify_customer")
          : json["notify_customer"],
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

  serialize(value: UpdateSpendLimit): any {
    return {
      ...extraProperties(value, [
        "action",
        "amount",
        "expectedVersion",
        "notifyCustomer",
        "thresholdPercents",
      ]),
      action:
        value.action != null
          ? SpendLimitActionSerializer.serialize(value.action)
          : value.action,
      amount: value.amount,
      expected_version: value.expectedVersion,
      notify_customer: value.notifyCustomer,
      threshold_percents: value.thresholdPercents,
    };
  },
};
