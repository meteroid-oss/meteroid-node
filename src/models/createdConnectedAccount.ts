// this file is @generated
import { extraProperties, pickProperties } from "../json.js";
import { decodeObject, decodePath } from "../decode.js";
import { type ConnectedAccount, ConnectedAccountSerializer } from "./connectedAccount.js";
import { type OnboardingLink, OnboardingLinkSerializer } from "./onboardingLink.js";
/** The account created, pending, with the link its owner onboards with. */
export interface CreatedConnectedAccount extends ConnectedAccount {
  /** The link its owner onboards with, answered this once. */
  onboardingLink: OnboardingLink;
}

/** Converts `CreatedConnectedAccount` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreatedConnectedAccountSerializer = {
  parse(json: any, path = "$"): CreatedConnectedAccount {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "onboarding_link",
        "connected_organization",
        "connected_tenant",
        "created_at",
        "id",
        "invitation",
        "metadata",
        "onboarding_completed_at",
        "onboarding_mode",
        "platform_customer",
        "revoked_at",
        "status",
        "type",
      ]),
      ...pickProperties(ConnectedAccountSerializer.parse(json, path), [
        "connectedOrganization",
        "connectedTenant",
        "createdAt",
        "id",
        "invitation",
        "metadata",
        "onboardingCompletedAt",
        "onboardingMode",
        "platformCustomer",
        "revokedAt",
        "status",
        "type",
      ]),
      onboardingLink: OnboardingLinkSerializer.parse(
        json["onboarding_link"],
        decodePath(path, "onboarding_link")
      ),
    };
  },

  serialize(value: CreatedConnectedAccount): any {
    return {
      ...extraProperties(value, [
        "onboardingLink",
        "connectedOrganization",
        "connectedTenant",
        "createdAt",
        "id",
        "invitation",
        "metadata",
        "onboardingCompletedAt",
        "onboardingMode",
        "platformCustomer",
        "revokedAt",
        "status",
        "type",
      ]),
      ...pickProperties(ConnectedAccountSerializer.serialize(value), [
        "connected_organization",
        "connected_tenant",
        "created_at",
        "id",
        "invitation",
        "metadata",
        "onboarding_completed_at",
        "onboarding_mode",
        "platform_customer",
        "revoked_at",
        "status",
        "type",
      ]),
      onboarding_link: OnboardingLinkSerializer.serialize(value.onboardingLink),
    };
  },
};
