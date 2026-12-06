// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** A new onboarding link to make; the body may be left out. */
export interface CreateOnboardingLink {
  /** Where the onboarding page links back to: an absolute http(s) URL; none when left out. */
  redirectUrl?: string | null | undefined;
}

/** Converts `CreateOnboardingLink` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreateOnboardingLinkSerializer = {
  parse(json: any, path = "$"): CreateOnboardingLink {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["redirect_url"]),
      redirectUrl:
        json["redirect_url"] != null
          ? decodeString(json["redirect_url"], path, "redirect_url")
          : json["redirect_url"],
    };
  },

  serialize(value: CreateOnboardingLink): any {
    return {
      ...extraProperties(value, ["redirectUrl"]),
      redirect_url: value.redirectUrl,
    };
  },
};
