// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath } from "../decode.js";
import { type MeInstance, MeInstanceSerializer } from "./meInstance.js";
import { type MeKey, MeKeySerializer } from "./meKey.js";
import { type MeOrganization, MeOrganizationSerializer } from "./meOrganization.js";
import { type MeTenant, MeTenantSerializer } from "./meTenant.js";
/** Who the calling credentials are. */
export interface Caller {
  instance: MeInstance;
  key: MeKey;
  organization: MeOrganization;
  tenant: MeTenant;
}

/** Converts `Caller` values from (`parse`) and to (`serialize`) their JSON form. */
export const CallerSerializer = {
  parse(json: any, path = "$"): Caller {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["instance", "key", "organization", "tenant"]),
      instance: MeInstanceSerializer.parse(
        json["instance"],
        decodePath(path, "instance")
      ),
      key: MeKeySerializer.parse(json["key"], decodePath(path, "key")),
      organization: MeOrganizationSerializer.parse(
        json["organization"],
        decodePath(path, "organization")
      ),
      tenant: MeTenantSerializer.parse(json["tenant"], decodePath(path, "tenant")),
    };
  },

  serialize(value: Caller): any {
    return {
      ...extraProperties(value, ["instance", "key", "organization", "tenant"]),
      instance: MeInstanceSerializer.serialize(value.instance),
      key: MeKeySerializer.serialize(value.key),
      organization: MeOrganizationSerializer.serialize(value.organization),
      tenant: MeTenantSerializer.serialize(value.tenant),
    };
  },
};
