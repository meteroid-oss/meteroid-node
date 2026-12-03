// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeDateTime,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type Entitlement, EntitlementSerializer } from "./entitlement.js";
import {
  type EntitlementProductRef,
  EntitlementProductRefSerializer,
} from "./entitlementProductRef.js";
import { type FeatureId, FeatureIdSerializer } from "./featureId.js";
import { type FeatureKind, FeatureKindSerializer } from "./featureKind.js";
import { type FeatureLimitSpec, FeatureLimitSpecSerializer } from "./featureLimitSpec.js";
import { type FeaturePolicy, FeaturePolicySerializer } from "./featurePolicy.js";
import { type FeatureStatus, FeatureStatusSerializer } from "./featureStatus.js";
import { type FeatureType, FeatureTypeSerializer } from "./featureType.js";
import { type FeatureValueSpec, FeatureValueSpecSerializer } from "./featureValueSpec.js";

export interface Feature {
  /** Unique key used to reference this feature in your code. Cannot be changed after creation. */
  code: string;
  createdAt: Date;
  /** The feature's default rows, the lowest tier. */
  defaults: Entitlement[];
  description?: string | null | undefined;
  /** Deprecated: the first of `defaults`. */
  entitlement?: Entitlement | null | undefined;
  /**
   * Deprecated: read `kind`; absent for a limit counted by your app or from a credit balance.
   * Removed once every client reads `kind`.
   */
  featureType?: FeatureType | null | undefined;
  id: FeatureId;
  kind: FeatureKind | (string & {});
  /** The resource type the feature applies per; absent: the customer. */
  level?: string | null | undefined;
  limit?: FeatureLimitSpec | null | undefined;
  name: string;
  policy?: FeaturePolicy | null | undefined;
  /** Product this feature belongs to. */
  product?: EntitlementProductRef | null | undefined;
  status: FeatureStatus | (string & {});
  unit?: string | null | undefined;
  value?: FeatureValueSpec | null | undefined;
}

/** Converts `Feature` values from (`parse`) and to (`serialize`) their JSON form. */
export const FeatureSerializer = {
  parse(json: any, path = "$"): Feature {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "code",
        "created_at",
        "defaults",
        "description",
        "entitlement",
        "feature_type",
        "id",
        "kind",
        "level",
        "limit",
        "name",
        "policy",
        "product",
        "status",
        "unit",
        "value",
      ]),
      code: decodeString(json["code"], path, "code"),
      createdAt: decodeDateTime(json["created_at"], path, "created_at"),
      defaults: decodeList(
        json["defaults"],
        path,
        "defaults",
        (item: any, p: string, i: number) =>
          EntitlementSerializer.parse(item, decodePath(p, i))
      ),
      description:
        json["description"] != null
          ? decodeString(json["description"], path, "description")
          : json["description"],
      entitlement:
        json["entitlement"] != null
          ? EntitlementSerializer.parse(
              json["entitlement"],
              decodePath(path, "entitlement")
            )
          : json["entitlement"],
      featureType:
        json["feature_type"] != null
          ? FeatureTypeSerializer.parse(
              json["feature_type"],
              decodePath(path, "feature_type")
            )
          : json["feature_type"],
      id: FeatureIdSerializer.parse(json["id"], decodePath(path, "id")),
      kind: FeatureKindSerializer.parse(json["kind"], decodePath(path, "kind")),
      level:
        json["level"] != null
          ? decodeString(json["level"], path, "level")
          : json["level"],
      limit:
        json["limit"] != null
          ? FeatureLimitSpecSerializer.parse(json["limit"], decodePath(path, "limit"))
          : json["limit"],
      name: decodeString(json["name"], path, "name"),
      policy:
        json["policy"] != null
          ? FeaturePolicySerializer.parse(json["policy"], decodePath(path, "policy"))
          : json["policy"],
      product:
        json["product"] != null
          ? EntitlementProductRefSerializer.parse(
              json["product"],
              decodePath(path, "product")
            )
          : json["product"],
      status: FeatureStatusSerializer.parse(json["status"], decodePath(path, "status")),
      unit:
        json["unit"] != null ? decodeString(json["unit"], path, "unit") : json["unit"],
      value:
        json["value"] != null
          ? FeatureValueSpecSerializer.parse(json["value"], decodePath(path, "value"))
          : json["value"],
    };
  },

  serialize(value: Feature): any {
    return {
      ...extraProperties(value, [
        "code",
        "createdAt",
        "defaults",
        "description",
        "entitlement",
        "featureType",
        "id",
        "kind",
        "level",
        "limit",
        "name",
        "policy",
        "product",
        "status",
        "unit",
        "value",
      ]),
      code: value.code,
      created_at: value.createdAt,
      defaults: value.defaults.map((item: any) => EntitlementSerializer.serialize(item)),
      description: value.description,
      entitlement:
        value.entitlement != null
          ? EntitlementSerializer.serialize(value.entitlement)
          : value.entitlement,
      feature_type:
        value.featureType != null
          ? FeatureTypeSerializer.serialize(value.featureType)
          : value.featureType,
      id: FeatureIdSerializer.serialize(value.id),
      kind: FeatureKindSerializer.serialize(value.kind),
      level: value.level,
      limit:
        value.limit != null
          ? FeatureLimitSpecSerializer.serialize(value.limit)
          : value.limit,
      name: value.name,
      policy:
        value.policy != null
          ? FeaturePolicySerializer.serialize(value.policy)
          : value.policy,
      product:
        value.product != null
          ? EntitlementProductRefSerializer.serialize(value.product)
          : value.product,
      status: FeatureStatusSerializer.serialize(value.status),
      unit: value.unit,
      value:
        value.value != null
          ? FeatureValueSpecSerializer.serialize(value.value)
          : value.value,
    };
  },
};
