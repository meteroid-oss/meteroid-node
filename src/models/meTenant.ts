// this file is @generated
import { extraProperties } from "../json.js";
import { decodeBoolean, decodeObject, decodePath, decodeString } from "../decode.js";
import {
  type TenantEnvironment,
  TenantEnvironmentSerializer,
} from "./tenantEnvironment.js";
import { type TenantId, TenantIdSerializer } from "./tenantId.js";
/** The tenant every call with these credentials reads and writes. */
export interface MeTenant {
  /** Its reporting currency (ISO 4217). */
  currency: string;
  environment: TenantEnvironment;
  id: TenantId;
  /**
   * Whether it is live: a `production` environment, whose invoices and payments are real.
   * Every other environment is a test one.
   */
  livemode: boolean;
  name: string;
}

/** Converts `MeTenant` values from (`parse`) and to (`serialize`) their JSON form. */
export const MeTenantSerializer = {
  parse(json: any, path = "$"): MeTenant {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["currency", "environment", "id", "livemode", "name"]),
      currency: decodeString(json["currency"], path, "currency"),
      environment: TenantEnvironmentSerializer.parse(
        json["environment"],
        decodePath(path, "environment")
      ),
      id: TenantIdSerializer.parse(json["id"], decodePath(path, "id")),
      livemode: decodeBoolean(json["livemode"], path, "livemode"),
      name: decodeString(json["name"], path, "name"),
    };
  },

  serialize(value: MeTenant): any {
    return {
      ...extraProperties(value, ["currency", "environment", "id", "livemode", "name"]),
      currency: value.currency,
      environment: TenantEnvironmentSerializer.serialize(value.environment),
      id: TenantIdSerializer.serialize(value.id),
      livemode: value.livemode,
      name: value.name,
    };
  },
};
