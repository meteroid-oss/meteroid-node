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
/** A setting left out takes its default. */
export interface RolloutSettingsInput {
  /** No cap when left out. */
  capPercent?: string | null | undefined;
  /** `contract_uplift` by default. */
  contractCap?: RolloutContractCap | null | undefined;
  /** 6 by default, at most 36. */
  delayMonths?: number | null | undefined;
  /** `keep_discount` by default. */
  negotiated?: RolloutNegotiatedPrices | null | undefined;
  /** 30 by default, at most 365. */
  noticeDays?: number | null | undefined;
  /** True by default: customers are told of their change. */
  notify?: boolean | null | undefined;
  /** False by default. */
  ramp?: boolean | null | undefined;
  /** 14 by default, at most 90. */
  reviewDays?: number | null | undefined;
  /** `keep` by default. */
  reviewDefault?: RolloutReviewDefault | null | undefined;
  /** `owner_review` by default. */
  salesLed?: RolloutSalesLed | null | undefined;
  /** Left out, no increase is delayed. */
  shockPercent?: number | null | undefined;
  startAfter?: string | null | undefined;
}

/** Converts `RolloutSettingsInput` values from (`parse`) and to (`serialize`) their JSON form. */
export const RolloutSettingsInputSerializer = {
  parse(json: any, path = "$"): RolloutSettingsInput {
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
          : json["cap_percent"],
      contractCap:
        json["contract_cap"] != null
          ? RolloutContractCapSerializer.parse(
              json["contract_cap"],
              decodePath(path, "contract_cap")
            )
          : json["contract_cap"],
      delayMonths:
        json["delay_months"] != null
          ? decodeInteger(json["delay_months"], path, "delay_months")
          : json["delay_months"],
      negotiated:
        json["negotiated"] != null
          ? RolloutNegotiatedPricesSerializer.parse(
              json["negotiated"],
              decodePath(path, "negotiated")
            )
          : json["negotiated"],
      noticeDays:
        json["notice_days"] != null
          ? decodeInteger(json["notice_days"], path, "notice_days")
          : json["notice_days"],
      notify:
        json["notify"] != null
          ? decodeBoolean(json["notify"], path, "notify")
          : json["notify"],
      ramp:
        json["ramp"] != null ? decodeBoolean(json["ramp"], path, "ramp") : json["ramp"],
      reviewDays:
        json["review_days"] != null
          ? decodeInteger(json["review_days"], path, "review_days")
          : json["review_days"],
      reviewDefault:
        json["review_default"] != null
          ? RolloutReviewDefaultSerializer.parse(
              json["review_default"],
              decodePath(path, "review_default")
            )
          : json["review_default"],
      salesLed:
        json["sales_led"] != null
          ? RolloutSalesLedSerializer.parse(
              json["sales_led"],
              decodePath(path, "sales_led")
            )
          : json["sales_led"],
      shockPercent:
        json["shock_percent"] != null
          ? decodeInteger(json["shock_percent"], path, "shock_percent")
          : json["shock_percent"],
      startAfter:
        json["start_after"] != null
          ? decodeString(json["start_after"], path, "start_after")
          : json["start_after"],
    };
  },

  serialize(value: RolloutSettingsInput): any {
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
      contract_cap:
        value.contractCap != null
          ? RolloutContractCapSerializer.serialize(value.contractCap)
          : value.contractCap,
      delay_months: value.delayMonths,
      negotiated:
        value.negotiated != null
          ? RolloutNegotiatedPricesSerializer.serialize(value.negotiated)
          : value.negotiated,
      notice_days: value.noticeDays,
      notify: value.notify,
      ramp: value.ramp,
      review_days: value.reviewDays,
      review_default:
        value.reviewDefault != null
          ? RolloutReviewDefaultSerializer.serialize(value.reviewDefault)
          : value.reviewDefault,
      sales_led:
        value.salesLed != null
          ? RolloutSalesLedSerializer.serialize(value.salesLed)
          : value.salesLed,
      shock_percent: value.shockPercent,
      start_after: value.startAfter,
    };
  },
};
