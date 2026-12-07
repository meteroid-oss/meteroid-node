// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type OrganizationId, OrganizationIdSerializer } from "./organizationId.js";
/** The organization the tenant belongs to. */
export interface MeOrganization {
  id: OrganizationId;
  name: string;
}

/** Converts `MeOrganization` values from (`parse`) and to (`serialize`) their JSON form. */
export const MeOrganizationSerializer = {
  parse(json: any, path = "$"): MeOrganization {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["id", "name"]),
      id: OrganizationIdSerializer.parse(json["id"], decodePath(path, "id")),
      name: decodeString(json["name"], path, "name"),
    };
  },

  serialize(value: MeOrganization): any {
    return {
      ...extraProperties(value, ["id", "name"]),
      id: OrganizationIdSerializer.serialize(value.id),
      name: value.name,
    };
  },
};
