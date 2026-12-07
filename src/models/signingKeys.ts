// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath } from "../decode.js";
import {
  type LicensingEndpoints,
  LicensingEndpointsSerializer,
} from "./licensingEndpoints.js";
import { type SigningKey, SigningKeySerializer } from "./signingKey.js";
/**
 * What an installation verifies licenses with and talks to. The keys are few (the active one,
 * then those rotated out): a resource, not a paged list.
 */
export interface SigningKeys {
  /** The public endpoints installations talk to. */
  endpoints: LicensingEndpoints;
  /** The active key first. The first key is created on first issue. */
  keys: SigningKey[];
}

/** Converts `SigningKeys` values from (`parse`) and to (`serialize`) their JSON form. */
export const SigningKeysSerializer = {
  parse(json: any, path = "$"): SigningKeys {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["endpoints", "keys"]),
      endpoints: LicensingEndpointsSerializer.parse(
        json["endpoints"],
        decodePath(path, "endpoints")
      ),
      keys: decodeList(json["keys"], path, "keys", (item: any, p: string, i: number) =>
        SigningKeySerializer.parse(item, decodePath(p, i))
      ),
    };
  },

  serialize(value: SigningKeys): any {
    return {
      ...extraProperties(value, ["endpoints", "keys"]),
      endpoints: LicensingEndpointsSerializer.serialize(value.endpoints),
      keys: value.keys.map((item: any) => SigningKeySerializer.serialize(item)),
    };
  },
};
