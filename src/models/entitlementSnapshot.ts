// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath, decodeString } from "../decode.js";
import {
  type SnapshotEntitlement,
  SnapshotEntitlementSerializer,
} from "./snapshotEntitlement.js";
/**
 * Every feature with its levels. `etag` is also the `ETag` header: send it back as
 * `If-None-Match` to get a 304 while nothing changed.
 */
export interface EntitlementSnapshot {
  /** Asserted attributes the stored resource's own overrode. */
  attributesIgnored: string[];
  data: SnapshotEntitlement[];
  etag: string;
  /** `usage_unavailable`: a level's usage could not be read, its `used` is absent. */
  warnings: string[];
}

/** Converts `EntitlementSnapshot` values from (`parse`) and to (`serialize`) their JSON form. */
export const EntitlementSnapshotSerializer = {
  parse(json: any, path = "$"): EntitlementSnapshot {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["attributes_ignored", "data", "etag", "warnings"]),
      attributesIgnored: decodeList(
        json["attributes_ignored"],
        path,
        "attributes_ignored",
        (item: any, p: string, i: number) => decodeString(item, p, i)
      ),
      data: decodeList(json["data"], path, "data", (item: any, p: string, i: number) =>
        SnapshotEntitlementSerializer.parse(item, decodePath(p, i))
      ),
      etag: decodeString(json["etag"], path, "etag"),
      warnings: decodeList(
        json["warnings"],
        path,
        "warnings",
        (item: any, p: string, i: number) => decodeString(item, p, i)
      ),
    };
  },

  serialize(value: EntitlementSnapshot): any {
    return {
      ...extraProperties(value, ["attributesIgnored", "data", "etag", "warnings"]),
      attributes_ignored: value.attributesIgnored,
      data: value.data.map((item: any) => SnapshotEntitlementSerializer.serialize(item)),
      etag: value.etag,
      warnings: value.warnings,
    };
  },
};
