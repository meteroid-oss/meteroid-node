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
/**
 * A merge patch of an offer's trial: a field left out is unchanged, `null` clears
 * `entitlements_from`. `days` is required to give a trial to an offer without one.
 */
export interface OfferTrialPatch {
  atEnd?: TrialAtEndInput | null | undefined;
  days?: number | null | undefined;
  entitlementsFrom?: string | null | undefined;
  missingPaymentMethod?: TrialMissingPaymentMethodInput | null | undefined;
  paymentMethod?: TrialPaymentMethod | null | undefined;
}

/** Converts `OfferTrialPatch` values from (`parse`) and to (`serialize`) their JSON form. */
export const OfferTrialPatchSerializer = {
  parse(json: any, path = "$"): OfferTrialPatch {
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
      days:
        json["days"] != null ? decodeInteger(json["days"], path, "days") : json["days"],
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

  serialize(value: OfferTrialPatch): any {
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
