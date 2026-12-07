// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeDateTime,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type CustomerRef, CustomerRefSerializer } from "./customerRef.js";
import { type EventActor, EventActorSerializer } from "./eventActor.js";
import { type Wallet, WalletSerializer } from "./wallet.js";
/** An automatic top-up was turned on or off, or its terms changed. */
export interface AutoTopUpConsentChangedEventData {
  actor: EventActor;
  changedAt: Date;
  configurationRevision?: string | undefined;
  consentAttestedAt?: Date | undefined;
  consentAttestedBy?: EventActor | undefined;
  /** The wallet's currency, or its credit unit's code. */
  currency: string;
  customer: CustomerRef;
  enabled: boolean;
  previousConfigurationRevision?: string | undefined;
  /**
   * The wallet, with its automatic top-up as changed, as `GET
   * /customers/{id}/wallets/{wallet}` reads it.
   */
  wallet: Wallet;
}

/** Converts `AutoTopUpConsentChangedEventData` values from (`parse`) and to (`serialize`) their JSON form. */
export const AutoTopUpConsentChangedEventDataSerializer = {
  parse(json: any, path = "$"): AutoTopUpConsentChangedEventData {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "actor",
        "changed_at",
        "configuration_revision",
        "consent_attested_at",
        "consent_attested_by",
        "currency",
        "customer",
        "enabled",
        "previous_configuration_revision",
        "wallet",
      ]),
      actor: EventActorSerializer.parse(json["actor"], decodePath(path, "actor")),
      changedAt: decodeDateTime(json["changed_at"], path, "changed_at"),
      configurationRevision:
        json["configuration_revision"] != null
          ? decodeString(json["configuration_revision"], path, "configuration_revision")
          : undefined,
      consentAttestedAt:
        json["consent_attested_at"] != null
          ? decodeDateTime(json["consent_attested_at"], path, "consent_attested_at")
          : undefined,
      consentAttestedBy:
        json["consent_attested_by"] != null
          ? EventActorSerializer.parse(
              json["consent_attested_by"],
              decodePath(path, "consent_attested_by")
            )
          : undefined,
      currency: decodeString(json["currency"], path, "currency"),
      customer: CustomerRefSerializer.parse(
        json["customer"],
        decodePath(path, "customer")
      ),
      enabled: decodeBoolean(json["enabled"], path, "enabled"),
      previousConfigurationRevision:
        json["previous_configuration_revision"] != null
          ? decodeString(
              json["previous_configuration_revision"],
              path,
              "previous_configuration_revision"
            )
          : undefined,
      wallet: WalletSerializer.parse(json["wallet"], decodePath(path, "wallet")),
    };
  },

  serialize(value: AutoTopUpConsentChangedEventData): any {
    return {
      ...extraProperties(value, [
        "actor",
        "changedAt",
        "configurationRevision",
        "consentAttestedAt",
        "consentAttestedBy",
        "currency",
        "customer",
        "enabled",
        "previousConfigurationRevision",
        "wallet",
      ]),
      actor: EventActorSerializer.serialize(value.actor),
      changed_at: value.changedAt,
      configuration_revision: value.configurationRevision,
      consent_attested_at: value.consentAttestedAt,
      consent_attested_by:
        value.consentAttestedBy != null
          ? EventActorSerializer.serialize(value.consentAttestedBy)
          : undefined,
      currency: value.currency,
      customer: CustomerRefSerializer.serialize(value.customer),
      enabled: value.enabled,
      previous_configuration_revision: value.previousConfigurationRevision,
      wallet: WalletSerializer.serialize(value.wallet),
    };
  },
};
