// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeInteger,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import {
  type RolloutContractCap,
  RolloutContractCapSerializer,
} from "./rolloutContractCap.js";
import {
  type RolloutNegotiatedPrices,
  RolloutNegotiatedPricesSerializer,
} from "./rolloutNegotiatedPrices.js";
import {
  type RolloutReviewDefault,
  RolloutReviewDefaultSerializer,
} from "./rolloutReviewDefault.js";
import { type RolloutSalesLed, RolloutSalesLedSerializer } from "./rolloutSalesLed.js";
/** How a rollout moves each subscription: dates, prices and who decides. */
export interface RolloutSettings {
  /** No price rises more than this percent. */
  capPercent?: string | undefined;
  contractCap: RolloutContractCap;
  delayMonths: number;
  negotiated: RolloutNegotiatedPrices;
  /** Days its customer is told ahead: nothing moves sooner. */
  noticeDays: number;
  /** Whether customers are told of their change. */
  notify: boolean;
  /** Between half the shock line and it, half of each price change first. */
  ramp: boolean;
  /** Days an owner has to decide once scheduled. */
  reviewDays: number;
  reviewDefault: RolloutReviewDefault;
  salesLed: RolloutSalesLed;
  /** Over it, a self-serve increase is delayed by `delay_months`; absent: never. */
  shockPercent?: number | undefined;
  /** Nothing moves before it. */
  startAfter?: string | undefined;
}

/** Converts `RolloutSettings` values from (`parse`) and to (`serialize`) their JSON form. */
export const RolloutSettingsSerializer = {
  parse(json: any, path = "$"): RolloutSettings {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "cap_percent",
        "contract_cap",
        "delay_months",
        "negotiated",
        "notice_days",
        "notify",
        "ramp",
        "review_days",
        "review_default",
        "sales_led",
        "shock_percent",
        "start_after",
      ]),
      capPercent:
        json["cap_percent"] != null
          ? decodeString(json["cap_percent"], path, "cap_percent")
          : undefined,
      contractCap: RolloutContractCapSerializer.parse(
        json["contract_cap"],
        decodePath(path, "contract_cap")
      ),
      delayMonths: decodeInteger(json["delay_months"], path, "delay_months"),
      negotiated: RolloutNegotiatedPricesSerializer.parse(
        json["negotiated"],
        decodePath(path, "negotiated")
      ),
      noticeDays: decodeInteger(json["notice_days"], path, "notice_days"),
      notify: decodeBoolean(json["notify"], path, "notify"),
      ramp: decodeBoolean(json["ramp"], path, "ramp"),
      reviewDays: decodeInteger(json["review_days"], path, "review_days"),
      reviewDefault: RolloutReviewDefaultSerializer.parse(
        json["review_default"],
        decodePath(path, "review_default")
      ),
      salesLed: RolloutSalesLedSerializer.parse(
        json["sales_led"],
        decodePath(path, "sales_led")
      ),
      shockPercent:
        json["shock_percent"] != null
          ? decodeInteger(json["shock_percent"], path, "shock_percent")
          : undefined,
      startAfter:
        json["start_after"] != null
          ? decodeString(json["start_after"], path, "start_after")
          : undefined,
    };
  },

  serialize(value: RolloutSettings): any {
    return {
      ...extraProperties(value, [
        "capPercent",
        "contractCap",
        "delayMonths",
        "negotiated",
        "noticeDays",
        "notify",
        "ramp",
        "reviewDays",
        "reviewDefault",
        "salesLed",
        "shockPercent",
        "startAfter",
      ]),
      cap_percent: value.capPercent,
      contract_cap: RolloutContractCapSerializer.serialize(value.contractCap),
      delay_months: value.delayMonths,
      negotiated: RolloutNegotiatedPricesSerializer.serialize(value.negotiated),
      notice_days: value.noticeDays,
      notify: value.notify,
      ramp: value.ramp,
      review_days: value.reviewDays,
      review_default: RolloutReviewDefaultSerializer.serialize(value.reviewDefault),
      sales_led: RolloutSalesLedSerializer.serialize(value.salesLed),
      shock_percent: value.shockPercent,
      start_after: value.startAfter,
    };
  },
};
