// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath } from "../decode.js";
import { type OfferOncePer, OfferOncePerSerializer } from "./offerOncePer.js";
/** Who may be given the offer: its trial and every grant, once per what `once_per` says. */
export interface OfferEligibility {
  oncePer: OfferOncePer;
}

/** Converts `OfferEligibility` values from (`parse`) and to (`serialize`) their JSON form. */
export const OfferEligibilitySerializer = {
  parse(json: any, path = "$"): OfferEligibility {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["once_per"]),
      oncePer: OfferOncePerSerializer.parse(
        json["once_per"],
        decodePath(path, "once_per")
      ),
    };
  },

  serialize(value: OfferEligibility): any {
    return {
      ...extraProperties(value, ["oncePer"]),
      once_per: OfferOncePerSerializer.serialize(value.oncePer),
    };
  },
};
