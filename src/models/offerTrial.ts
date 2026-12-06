// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodePath } from "../decode.js";
import { type PlanRef, PlanRefSerializer } from "./planRef.js";
import { type TrialAtEnd, TrialAtEndSerializer } from "./trialAtEnd.js";
import {
  type TrialMissingPaymentMethod,
  TrialMissingPaymentMethodSerializer,
} from "./trialMissingPaymentMethod.js";
import {
  type TrialPaymentMethod,
  TrialPaymentMethodSerializer,
} from "./trialPaymentMethod.js";
/** An offer's trial: a free period before billing, and what its end does. */
export interface OfferTrial {
  atEnd: TrialAtEnd;
  /** Its length in days. */
  days: number;
  /**
   * The plan whose entitlements it gives over the subscription's own (a reverse trial); null:
   * the subscription's plan's.
   */
  entitlementsFrom: PlanRef | null;
  missingPaymentMethod: TrialMissingPaymentMethod;
  paymentMethod: TrialPaymentMethod;
}

/** Converts `OfferTrial` values from (`parse`) and to (`serialize`) their JSON form. */
export const OfferTrialSerializer = {
  parse(json: any, path = "$"): OfferTrial {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "at_end",
        "days",
        "entitlements_from",
        "missing_payment_method",
        "payment_method",
      ]),
      atEnd: TrialAtEndSerializer.parse(json["at_end"], decodePath(path, "at_end")),
      days: decodeInteger(json["days"], path, "days"),
      entitlementsFrom:
        json["entitlements_from"] != null
          ? PlanRefSerializer.parse(
              json["entitlements_from"],
              decodePath(path, "entitlements_from")
            )
          : json["entitlements_from"],
      missingPaymentMethod: TrialMissingPaymentMethodSerializer.parse(
        json["missing_payment_method"],
        decodePath(path, "missing_payment_method")
      ),
      paymentMethod: TrialPaymentMethodSerializer.parse(
        json["payment_method"],
        decodePath(path, "payment_method")
      ),
    };
  },

  serialize(value: OfferTrial): any {
    return {
      ...extraProperties(value, [
        "atEnd",
        "days",
        "entitlementsFrom",
        "missingPaymentMethod",
        "paymentMethod",
      ]),
      at_end: TrialAtEndSerializer.serialize(value.atEnd),
      days: value.days,
      entitlements_from:
        value.entitlementsFrom != null
          ? PlanRefSerializer.serialize(value.entitlementsFrom)
          : value.entitlementsFrom,
      missing_payment_method: TrialMissingPaymentMethodSerializer.serialize(
        value.missingPaymentMethod
      ),
      payment_method: TrialPaymentMethodSerializer.serialize(value.paymentMethod),
    };
  },
};
