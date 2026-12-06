// this file is @generated
import { extraProperties } from "../json.js";
import { decodeMap, decodeObject, decodePath, decodeString } from "../decode.js";
import { type CountryCode, CountryCodeSerializer } from "./countryCode.js";
import { type OnboardingMode, OnboardingModeSerializer } from "./onboardingMode.js";
/** An express account to create, pending until its owner onboards. */
export interface CreateConnectedAccount {
  /** The organization's country, ISO 3166-1 alpha-2. */
  country?: CountryCode | null | undefined;
  /** Who is invited to onboard; a platform has one pending account per email. */
  email?: string | null | undefined;
  /** A JSON object of the platform's own, read back on the account. */
  metadata?: { [key: string]: unknown } | null | undefined;
  /**
   * `express` (the platform's API key acts for it) when left out, or `full` (its owner also
   * signs in).
   */
  mode?: OnboardingMode | null | undefined;
  /** The organization onboarding creates. */
  organizationName?: string | null | undefined;
  /** Where the onboarding page links back to: an absolute http(s) URL. */
  redirectUrl?: string | null | undefined;
}

/** Converts `CreateConnectedAccount` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreateConnectedAccountSerializer = {
  parse(json: any, path = "$"): CreateConnectedAccount {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "country",
        "email",
        "metadata",
        "mode",
        "organization_name",
        "redirect_url",
      ]),
      country:
        json["country"] != null
          ? CountryCodeSerializer.parse(json["country"], decodePath(path, "country"))
          : json["country"],
      email:
        json["email"] != null
          ? decodeString(json["email"], path, "email")
          : json["email"],
      metadata:
        json["metadata"] != null
          ? decodeMap(json["metadata"], path, "metadata", (entry: any) => entry)
          : json["metadata"],
      mode:
        json["mode"] != null
          ? OnboardingModeSerializer.parse(json["mode"], decodePath(path, "mode"))
          : json["mode"],
      organizationName:
        json["organization_name"] != null
          ? decodeString(json["organization_name"], path, "organization_name")
          : json["organization_name"],
      redirectUrl:
        json["redirect_url"] != null
          ? decodeString(json["redirect_url"], path, "redirect_url")
          : json["redirect_url"],
    };
  },

  serialize(value: CreateConnectedAccount): any {
    return {
      ...extraProperties(value, [
        "country",
        "email",
        "metadata",
        "mode",
        "organizationName",
        "redirectUrl",
      ]),
      country:
        value.country != null
          ? CountryCodeSerializer.serialize(value.country)
          : value.country,
      email: value.email,
      metadata: value.metadata,
      mode:
        value.mode != null ? OnboardingModeSerializer.serialize(value.mode) : value.mode,
      organization_name: value.organizationName,
      redirect_url: value.redirectUrl,
    };
  },
};
