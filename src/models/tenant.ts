// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import {
  type TenantEnvironment,
  TenantEnvironmentSerializer,
} from "./tenantEnvironment.js";
import { type TenantId, TenantIdSerializer } from "./tenantId.js";
/** The tenant: its environment and the currencies it bills in. */
export interface Tenant {
  /** The currencies its customers, plans and invoices may be in (ISO 4217). */
  availableCurrencies: string[];
  /** Its reporting currency (ISO 4217). */
  currency: string;
  environment: TenantEnvironment;
  id: TenantId;
  /** Whether it is live: a `production` environment, whose invoices and payments are real. */
  livemode: boolean;
  name: string;
}

/** Converts `Tenant` values from (`parse`) and to (`serialize`) their JSON form. */
export const TenantSerializer = {
  parse(json: any, path = "$"): Tenant {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "available_currencies",
        "currency",
        "environment",
        "id",
        "livemode",
        "name",
      ]),
      availableCurrencies: decodeList(
        json["available_currencies"],
        path,
        "available_currencies",
        (item: any, p: string, i: number) => decodeString(item, p, i)
      ),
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

  serialize(value: Tenant): any {
    return {
      ...extraProperties(value, [
        "availableCurrencies",
        "currency",
        "environment",
        "id",
        "livemode",
        "name",
      ]),
      available_currencies: value.availableCurrencies,
      currency: value.currency,
      environment: TenantEnvironmentSerializer.serialize(value.environment),
      id: TenantIdSerializer.serialize(value.id),
      livemode: value.livemode,
      name: value.name,
    };
  },
};
