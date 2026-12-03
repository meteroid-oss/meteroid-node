// this file is @generated
import { decodeObject } from "../decode.js";
import {
  type AppCountedEffectiveEntitlementValue,
  AppCountedEffectiveEntitlementValueSerializer,
} from "./appCountedEffectiveEntitlementValue.js";
import {
  type BooleanEffectiveEntitlementValue,
  BooleanEffectiveEntitlementValueSerializer,
} from "./booleanEffectiveEntitlementValue.js";
import {
  type ConfigEffectiveEntitlementValue,
  ConfigEffectiveEntitlementValueSerializer,
} from "./configEffectiveEntitlementValue.js";
import {
  type CreditBalanceEffectiveEntitlementValue,
  CreditBalanceEffectiveEntitlementValueSerializer,
} from "./creditBalanceEffectiveEntitlementValue.js";
import {
  type MeteredEffectiveEntitlementValue,
  MeteredEffectiveEntitlementValueSerializer,
} from "./meteredEffectiveEntitlementValue.js";
import {
  type NotEntitledEffectiveEntitlementValue,
  NotEntitledEffectiveEntitlementValueSerializer,
} from "./notEntitledEffectiveEntitlementValue.js";

export interface EffectiveEntitlementValueBoolean
  extends BooleanEffectiveEntitlementValue {
  type: "BOOLEAN";
}
export interface EffectiveEntitlementValueMetered
  extends MeteredEffectiveEntitlementValue {
  type: "METERED";
}
export interface EffectiveEntitlementValueConfig extends ConfigEffectiveEntitlementValue {
  type: "CONFIG";
}
export interface EffectiveEntitlementValueAppCounted
  extends AppCountedEffectiveEntitlementValue {
  type: "APP_COUNTED";
}
export interface EffectiveEntitlementValueCreditBalance
  extends CreditBalanceEffectiveEntitlementValue {
  type: "CREDIT_BALANCE";
}
export interface EffectiveEntitlementValueNotEntitled
  extends NotEntitledEffectiveEntitlementValue {
  type: "NOT_ENTITLED";
}

/** SDKs that predate a variant read it as an unknown value rather than failing the response. */
export type EffectiveEntitlementValue =
  | EffectiveEntitlementValueBoolean
  | EffectiveEntitlementValueMetered
  | EffectiveEntitlementValueConfig
  | EffectiveEntitlementValueAppCounted
  | EffectiveEntitlementValueCreditBalance
  | EffectiveEntitlementValueNotEntitled;

/** Converts `EffectiveEntitlementValue` values from (`parse`) and to (`serialize`) their JSON form. */
export const EffectiveEntitlementValueSerializer = {
  parse(json: any, path = "$"): EffectiveEntitlementValue {
    decodeObject(json, path);
    switch (json["type"]) {
      case "BOOLEAN":
        return {
          ...BooleanEffectiveEntitlementValueSerializer.parse(json, path),
          type: "BOOLEAN",
        };
      case "METERED":
        return {
          ...MeteredEffectiveEntitlementValueSerializer.parse(json, path),
          type: "METERED",
        };
      case "CONFIG":
        return {
          ...ConfigEffectiveEntitlementValueSerializer.parse(json, path),
          type: "CONFIG",
        };
      case "APP_COUNTED":
        return {
          ...AppCountedEffectiveEntitlementValueSerializer.parse(json, path),
          type: "APP_COUNTED",
        };
      case "CREDIT_BALANCE":
        return {
          ...CreditBalanceEffectiveEntitlementValueSerializer.parse(json, path),
          type: "CREDIT_BALANCE",
        };
      case "NOT_ENTITLED":
        return {
          ...NotEntitledEffectiveEntitlementValueSerializer.parse(json, path),
          type: "NOT_ENTITLED",
        };
      default:
        // A variant added to the API after this SDK was generated, kept as received.
        return json;
    }
  },

  serialize(value: EffectiveEntitlementValue): any {
    switch (value.type) {
      case "BOOLEAN":
        return {
          ...BooleanEffectiveEntitlementValueSerializer.serialize(value),
          type: "BOOLEAN",
        };
      case "METERED":
        return {
          ...MeteredEffectiveEntitlementValueSerializer.serialize(value),
          type: "METERED",
        };
      case "CONFIG":
        return {
          ...ConfigEffectiveEntitlementValueSerializer.serialize(value),
          type: "CONFIG",
        };
      case "APP_COUNTED":
        return {
          ...AppCountedEffectiveEntitlementValueSerializer.serialize(value),
          type: "APP_COUNTED",
        };
      case "CREDIT_BALANCE":
        return {
          ...CreditBalanceEffectiveEntitlementValueSerializer.serialize(value),
          type: "CREDIT_BALANCE",
        };
      case "NOT_ENTITLED":
        return {
          ...NotEntitledEffectiveEntitlementValueSerializer.serialize(value),
          type: "NOT_ENTITLED",
        };
      default:
        return value;
    }
  },
};
