// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeDateTime,
  decodeInteger,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type SpendLimitAction, SpendLimitActionSerializer } from "./spendLimitAction.js";
import { type SpendLimitId, SpendLimitIdSerializer } from "./spendLimitId.js";
import { type SpendLimitSetBy, SpendLimitSetBySerializer } from "./spendLimitSetBy.js";
import { type SpendLimitStatus, SpendLimitStatusSerializer } from "./spendLimitStatus.js";
/**
 * Alerts on the usage charges of a customer's current billing periods in one currency, at
 * percentages of an amount. Meteroid never stops usage nor charges anything for a limit.
 */
export interface SpendLimit {
  action: SpendLimitAction;
  /** In minor units of the currency. */
  amount: number;
  /** Archived: it no longer alerts. */
  archived: boolean;
  /** When it was archived; none on a live limit. */
  archivedAt: Date | null;
  /** When `spend` was last measured. */
  asOf?: Date | undefined;
  createdAt: Date;
  /** ISO 4217. */
  currency: string;
  /** The limit's id. */
  id: SpendLimitId;
  /** Whether the customer receives its alerts by email. */
  notifyCustomer: boolean;
  /** When the earliest of those periods ends, resetting part or all of the spend. */
  resetsAt?: string | undefined;
  setBy: SpendLimitSetBy;
  /**
   * Usage charges of the current billing periods of the customer's subscriptions in the
   * currency, usage not invoiced yet included, in minor units. Absent until first measured.
   */
  spend?: number | undefined;
  status: SpendLimitStatus;
  /**
   * Whole percents of the amount at which an alert is sent, ascending (`["50", "80"]`);
   * reaching the amount always sends one.
   */
  thresholdPercents: string[];
  updatedAt: Date;
  /** Send it back as `expected_version` to change the limit. */
  version: number;
}

/** Converts `SpendLimit` values from (`parse`) and to (`serialize`) their JSON form. */
export const SpendLimitSerializer = {
  parse(json: any, path = "$"): SpendLimit {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "action",
        "amount",
        "archived",
        "archived_at",
        "as_of",
        "created_at",
        "currency",
        "id",
        "notify_customer",
        "resets_at",
        "set_by",
        "spend",
        "status",
        "threshold_percents",
        "updated_at",
        "version",
      ]),
      action: SpendLimitActionSerializer.parse(
        json["action"],
        decodePath(path, "action")
      ),
      amount: decodeInteger(json["amount"], path, "amount"),
      archived: decodeBoolean(json["archived"], path, "archived"),
      archivedAt:
        json["archived_at"] != null
          ? decodeDateTime(json["archived_at"], path, "archived_at")
          : json["archived_at"],
      asOf:
        json["as_of"] != null ? decodeDateTime(json["as_of"], path, "as_of") : undefined,
      createdAt: decodeDateTime(json["created_at"], path, "created_at"),
      currency: decodeString(json["currency"], path, "currency"),
      id: SpendLimitIdSerializer.parse(json["id"], decodePath(path, "id")),
      notifyCustomer: decodeBoolean(json["notify_customer"], path, "notify_customer"),
      resetsAt:
        json["resets_at"] != null
          ? decodeString(json["resets_at"], path, "resets_at")
          : undefined,
      setBy: SpendLimitSetBySerializer.parse(json["set_by"], decodePath(path, "set_by")),
      spend:
        json["spend"] != null ? decodeInteger(json["spend"], path, "spend") : undefined,
      status: SpendLimitStatusSerializer.parse(
        json["status"],
        decodePath(path, "status")
      ),
      thresholdPercents: decodeList(
        json["threshold_percents"],
        path,
        "threshold_percents",
        (item: any, p: string, i: number) => decodeString(item, p, i)
      ),
      updatedAt: decodeDateTime(json["updated_at"], path, "updated_at"),
      version: decodeInteger(json["version"], path, "version"),
    };
  },

  serialize(value: SpendLimit): any {
    return {
      ...extraProperties(value, [
        "action",
        "amount",
        "archived",
        "archivedAt",
        "asOf",
        "createdAt",
        "currency",
        "id",
        "notifyCustomer",
        "resetsAt",
        "setBy",
        "spend",
        "status",
        "thresholdPercents",
        "updatedAt",
        "version",
      ]),
      action: SpendLimitActionSerializer.serialize(value.action),
      amount: value.amount,
      archived: value.archived,
      archived_at: value.archivedAt,
      as_of: value.asOf,
      created_at: value.createdAt,
      currency: value.currency,
      id: SpendLimitIdSerializer.serialize(value.id),
      notify_customer: value.notifyCustomer,
      resets_at: value.resetsAt,
      set_by: SpendLimitSetBySerializer.serialize(value.setBy),
      spend: value.spend,
      status: SpendLimitStatusSerializer.serialize(value.status),
      threshold_percents: value.thresholdPercents,
      updated_at: value.updatedAt,
      version: value.version,
    };
  },
};
