// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodePath, decodeString } from "../decode.js";
import { type TrialAtEndInput, TrialAtEndInputSerializer } from "./trialAtEndInput.js";
import {
  type TrialMissingPaymentMethodInput,
  TrialMissingPaymentMethodInputSerializer,
} from "./trialMissingPaymentMethodInput.js";
/**
 * A trial of its own terms: `days` or an `end_date` (exclusive), one of them. It bills nothing;
 * what it does at its end and without a payment method is the chosen offer's unless given.
 */
export interface CustomTrial {
  /** What its end does; the chosen offer's trial's when left out, else `convert`. */
  atEnd?: TrialAtEndInput | undefined;
  /** 1 to 3,650. */
  days?: number | undefined;
  /** After the billing start, 3,650 days at most. */
  endDate?: string | undefined;
  /**
   * The plan whose entitlements it gives, by code or id; the chosen offer's trial's when left
   * out.
   */
  entitlementsFrom?: string | undefined;
  /**
   * What a converting end does without a payment method; the chosen offer's trial's when left
   * out, else `await_payment`.
   */
  missingPaymentMethod?: TrialMissingPaymentMethodInput | undefined;
  /** `custom`: names this variant of `SubscriptionTrialInput`. */
  type: "custom";
}

/** Converts `CustomTrial` values from (`parse`) and to (`serialize`) their JSON form. */
export const CustomTrialSerializer = {
  parse(json: any, path = "$"): CustomTrial {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "at_end",
        "days",
        "end_date",
        "entitlements_from",
        "missing_payment_method",
        "type",
      ]),
      atEnd:
        json["at_end"] != null
          ? TrialAtEndInputSerializer.parse(json["at_end"], decodePath(path, "at_end"))
          : undefined,
      days: json["days"] != null ? decodeInteger(json["days"], path, "days") : undefined,
      endDate:
        json["end_date"] != null
          ? decodeString(json["end_date"], path, "end_date")
          : undefined,
      entitlementsFrom:
        json["entitlements_from"] != null
          ? decodeString(json["entitlements_from"], path, "entitlements_from")
          : undefined,
      missingPaymentMethod:
        json["missing_payment_method"] != null
          ? TrialMissingPaymentMethodInputSerializer.parse(
              json["missing_payment_method"],
              decodePath(path, "missing_payment_method")
            )
          : undefined,
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "custom")
          : "custom",
    };
  },

  serialize(value: CustomTrial): any {
    return {
      ...extraProperties(value, [
        "atEnd",
        "days",
        "endDate",
        "entitlementsFrom",
        "missingPaymentMethod",
        "type",
      ]),
      at_end:
        value.atEnd != null
          ? TrialAtEndInputSerializer.serialize(value.atEnd)
          : undefined,
      days: value.days,
      end_date: value.endDate,
      entitlements_from: value.entitlementsFrom,
      missing_payment_method:
        value.missingPaymentMethod != null
          ? TrialMissingPaymentMethodInputSerializer.serialize(value.missingPaymentMethod)
          : undefined,
      type: value.type ?? "custom",
    };
  },
};
