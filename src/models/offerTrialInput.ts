// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodePath, decodeString } from "../decode.js";
import { type TrialAtEndInput, TrialAtEndInputSerializer } from "./trialAtEndInput.js";
import {
  type TrialMissingPaymentMethodInput,
  TrialMissingPaymentMethodInputSerializer,
} from "./trialMissingPaymentMethodInput.js";
import {
  type TrialPaymentMethod,
  TrialPaymentMethodSerializer,
} from "./trialPaymentMethod.js";
/** An offer's trial as written. */
export interface OfferTrialInput {
  /** `convert` when left out. */
  atEnd?: TrialAtEndInput | null | undefined;
  days: number;
  /**
   * The plan whose entitlements it gives, by code or id; the subscription's plan's when left
   * out.
   */
  entitlementsFrom?: string | null | undefined;
  /** `await_payment` when left out. */
  missingPaymentMethod?: TrialMissingPaymentMethodInput | null | undefined;
  /** `required` when left out. */
  paymentMethod?: TrialPaymentMethod | null | undefined;
}

/** Converts `OfferTrialInput` values from (`parse`) and to (`serialize`) their JSON form. */
export const OfferTrialInputSerializer = {
  parse(json: any, path = "$"): OfferTrialInput {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "at_end",
        "days",
        "entitlements_from",
        "missing_payment_method",
        "payment_method",
      ]),
      atEnd:
        json["at_end"] != null
          ? TrialAtEndInputSerializer.parse(json["at_end"], decodePath(path, "at_end"))
          : json["at_end"],
      days: decodeInteger(json["days"], path, "days"),
      entitlementsFrom:
        json["entitlements_from"] != null
          ? decodeString(json["entitlements_from"], path, "entitlements_from")
          : json["entitlements_from"],
      missingPaymentMethod:
        json["missing_payment_method"] != null
          ? TrialMissingPaymentMethodInputSerializer.parse(
              json["missing_payment_method"],
              decodePath(path, "missing_payment_method")
            )
          : json["missing_payment_method"],
      paymentMethod:
        json["payment_method"] != null
          ? TrialPaymentMethodSerializer.parse(
              json["payment_method"],
              decodePath(path, "payment_method")
            )
          : json["payment_method"],
    };
  },

  serialize(value: OfferTrialInput): any {
    return {
      ...extraProperties(value, [
        "atEnd",
        "days",
        "entitlementsFrom",
        "missingPaymentMethod",
        "paymentMethod",
      ]),
      at_end:
        value.atEnd != null
          ? TrialAtEndInputSerializer.serialize(value.atEnd)
          : value.atEnd,
      days: value.days,
      entitlements_from: value.entitlementsFrom,
      missing_payment_method:
        value.missingPaymentMethod != null
          ? TrialMissingPaymentMethodInputSerializer.serialize(value.missingPaymentMethod)
          : value.missingPaymentMethod,
      payment_method:
        value.paymentMethod != null
          ? TrialPaymentMethodSerializer.serialize(value.paymentMethod)
          : value.paymentMethod,
    };
  },
};
