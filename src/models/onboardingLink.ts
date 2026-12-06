// this file is @generated
import { extraProperties } from "../json.js";
import { decodeDateTime, decodeObject, decodeString } from "../decode.js";
/** A one-time link the account's owner onboards with, until it expires or a newer one is made. */
export interface OnboardingLink {
  /** It stops working then, or earlier once used or replaced by a newer link. */
  expiresAt: Date;
  /** The onboarding page, a bearer credential: send it to the account's owner only. */
  url: string;
}

/** Converts `OnboardingLink` values from (`parse`) and to (`serialize`) their JSON form. */
export const OnboardingLinkSerializer = {
  parse(json: any, path = "$"): OnboardingLink {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["expires_at", "url"]),
      expiresAt: decodeDateTime(json["expires_at"], path, "expires_at"),
      url: decodeString(json["url"], path, "url"),
    };
  },

  serialize(value: OnboardingLink): any {
    return {
      ...extraProperties(value, ["expiresAt", "url"]),
      expires_at: value.expiresAt,
      url: value.url,
    };
  },
};
