// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type CountryCode, CountryCodeSerializer } from "./countryCode.js";
/** Who was invited to onboard an express account, as the platform created it. */
export interface Invitation {
  /** The organization's country, ISO 3166-1 alpha-2. */
  country: CountryCode | null;
  /** Who is invited to onboard. */
  email: string;
  /** The organization onboarding creates. */
  organizationName: string | null;
}

/** Converts `Invitation` values from (`parse`) and to (`serialize`) their JSON form. */
export const InvitationSerializer = {
  parse(json: any, path = "$"): Invitation {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["country", "email", "organization_name"]),
      country:
        json["country"] != null
          ? CountryCodeSerializer.parse(json["country"], decodePath(path, "country"))
          : json["country"],
      email: decodeString(json["email"], path, "email"),
      organizationName:
        json["organization_name"] != null
          ? decodeString(json["organization_name"], path, "organization_name")
          : json["organization_name"],
    };
  },

  serialize(value: Invitation): any {
    return {
      ...extraProperties(value, ["country", "email", "organizationName"]),
      country:
        value.country != null
          ? CountryCodeSerializer.serialize(value.country)
          : value.country,
      email: value.email,
      organization_name: value.organizationName,
    };
  },
};
