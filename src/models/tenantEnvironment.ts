// this file is @generated
import { decodeString } from "../decode.js";
/** The tenant's environment: `production` bills for real; the others are for tests. */
export const TenantEnvironment = {
  Production: "production",
  Staging: "staging",
  Qa: "qa",
  Development: "development",
  Sandbox: "sandbox",
  Demo: "demo",
} as const;
export type TenantEnvironment =
  | (typeof TenantEnvironment)[keyof typeof TenantEnvironment]
  | (string & {});

/** Converts `TenantEnvironment` values from (`parse`) and to (`serialize`) their JSON form. */
export const TenantEnvironmentSerializer = {
  parse(json: any, path = "$"): TenantEnvironment {
    return decodeString(json, path);
  },

  serialize(value: TenantEnvironment): any {
    return value;
  },
};
