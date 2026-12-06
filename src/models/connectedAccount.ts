// this file is @generated
import { extraProperties } from "../json.js";
import { decodeDateTime, decodeMap, decodeObject, decodePath } from "../decode.js";
import {
  type ConnectedAccountId,
  ConnectedAccountIdSerializer,
} from "./connectedAccountId.js";
import { type ConnectionStatus, ConnectionStatusSerializer } from "./connectionStatus.js";
import { type ConnectionType, ConnectionTypeSerializer } from "./connectionType.js";
import { type CustomerRef, CustomerRefSerializer } from "./customerRef.js";
import { type Invitation, InvitationSerializer } from "./invitation.js";
import { type OnboardingMode, OnboardingModeSerializer } from "./onboardingMode.js";
import { type OrganizationId, OrganizationIdSerializer } from "./organizationId.js";
import { type TenantId, TenantIdSerializer } from "./tenantId.js";
/**
 * An organization connected to the platform: one it created and onboarded (`express`), or one
 * that authorized it through OAuth (`standard`).
 */
export interface ConnectedAccount {
  /** The organization the account is, once onboarded. */
  connectedOrganization: OrganizationId | null;
  /**
   * An express account's tenant. A standard account's tenant is named per request
   * (`x-meteroid-tenant`), its first one by default.
   */
  connectedTenant: TenantId | null;
  createdAt: Date;
  id: ConnectedAccountId;
  /** An express account's invitation; none for a standard account. */
  invitation: Invitation | null;
  /** The platform's own JSON object. */
  metadata: { [key: string]: unknown } | null;
  /** Null until the account is onboarded. */
  onboardingCompletedAt: Date | null;
  /**
   * `express`: the platform's API key acts for it, no user signs in; `full`: its owner also
   * signs in.
   */
  onboardingMode: OnboardingMode;
  /** The customer the platform bills the account as, in the platform's own tenant. */
  platformCustomer: CustomerRef | null;
  /** When it was disconnected; none while connected. */
  revokedAt: Date | null;
  /**
   * `pending` until onboarded, `active` while the platform may act for it, `revoked` once
   * disconnected, `suspended` while access is suspended.
   */
  status: ConnectionStatus;
  /**
   * `express`: created and onboarded by the platform; `standard`: an organization that
   * authorized the platform through OAuth.
   */
  type: ConnectionType;
}

/** Converts `ConnectedAccount` values from (`parse`) and to (`serialize`) their JSON form. */
export const ConnectedAccountSerializer = {
  parse(json: any, path = "$"): ConnectedAccount {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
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
      connectedOrganization:
        json["connected_organization"] != null
          ? OrganizationIdSerializer.parse(
              json["connected_organization"],
              decodePath(path, "connected_organization")
            )
          : json["connected_organization"],
      connectedTenant:
        json["connected_tenant"] != null
          ? TenantIdSerializer.parse(
              json["connected_tenant"],
              decodePath(path, "connected_tenant")
            )
          : json["connected_tenant"],
      createdAt: decodeDateTime(json["created_at"], path, "created_at"),
      id: ConnectedAccountIdSerializer.parse(json["id"], decodePath(path, "id")),
      invitation:
        json["invitation"] != null
          ? InvitationSerializer.parse(json["invitation"], decodePath(path, "invitation"))
          : json["invitation"],
      metadata:
        json["metadata"] != null
          ? decodeMap(json["metadata"], path, "metadata", (entry: any) => entry)
          : json["metadata"],
      onboardingCompletedAt:
        json["onboarding_completed_at"] != null
          ? decodeDateTime(
              json["onboarding_completed_at"],
              path,
              "onboarding_completed_at"
            )
          : json["onboarding_completed_at"],
      onboardingMode: OnboardingModeSerializer.parse(
        json["onboarding_mode"],
        decodePath(path, "onboarding_mode")
      ),
      platformCustomer:
        json["platform_customer"] != null
          ? CustomerRefSerializer.parse(
              json["platform_customer"],
              decodePath(path, "platform_customer")
            )
          : json["platform_customer"],
      revokedAt:
        json["revoked_at"] != null
          ? decodeDateTime(json["revoked_at"], path, "revoked_at")
          : json["revoked_at"],
      status: ConnectionStatusSerializer.parse(
        json["status"],
        decodePath(path, "status")
      ),
      type: ConnectionTypeSerializer.parse(json["type"], decodePath(path, "type")),
    };
  },

  serialize(value: ConnectedAccount): any {
    return {
      ...extraProperties(value, [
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
      connected_organization:
        value.connectedOrganization != null
          ? OrganizationIdSerializer.serialize(value.connectedOrganization)
          : value.connectedOrganization,
      connected_tenant:
        value.connectedTenant != null
          ? TenantIdSerializer.serialize(value.connectedTenant)
          : value.connectedTenant,
      created_at: value.createdAt,
      id: ConnectedAccountIdSerializer.serialize(value.id),
      invitation:
        value.invitation != null
          ? InvitationSerializer.serialize(value.invitation)
          : value.invitation,
      metadata: value.metadata,
      onboarding_completed_at: value.onboardingCompletedAt,
      onboarding_mode: OnboardingModeSerializer.serialize(value.onboardingMode),
      platform_customer:
        value.platformCustomer != null
          ? CustomerRefSerializer.serialize(value.platformCustomer)
          : value.platformCustomer,
      revoked_at: value.revokedAt,
      status: ConnectionStatusSerializer.serialize(value.status),
      type: ConnectionTypeSerializer.serialize(value.type),
    };
  },
};
