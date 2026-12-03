// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type EntitlementValue, EntitlementValueSerializer } from "./entitlementValue.js";
import { type FeatureKind, FeatureKindSerializer } from "./featureKind.js";
import { type FeatureLimitSpec, FeatureLimitSpecSerializer } from "./featureLimitSpec.js";
import { type FeaturePolicy, FeaturePolicySerializer } from "./featurePolicy.js";
import { type FeatureType, FeatureTypeSerializer } from "./featureType.js";
import { type FeatureValueSpec, FeatureValueSpecSerializer } from "./featureValueSpec.js";
import { type ProductId, ProductIdSerializer } from "./productId.js";

export interface CreateFeatureRequest {
  /** Unique key used to reference this feature in your code. Cannot be changed after creation. */
  code: string;
  description?: string | null | undefined;
  /** Feature-level (default) entitlement, applied to all subscriptions as the lowest-priority. */
  entitlement?: EntitlementValue | null | undefined;
  /**
   * Deprecated: send `kind`. `METERED` is a `LIMIT` counted from events, a `CONFIG` boolean is
   * `BOOLEAN`, any other `CONFIG` a `VALUE` (`MAP` is `JSON`). With `kind`, both must agree.
   */
  featureType?: FeatureType | null | undefined;
  /** Fixed at creation. Required, unless the deprecated `feature_type` is sent. */
  kind?: FeatureKind | null | undefined;
  /** The resource type the feature applies per (`rty_…`). Omit for the customer. */
  level?: string | null | undefined;
  /** `LIMIT` only. */
  limit?: FeatureLimitSpec | null | undefined;
  name: string;
  /** Limits only. */
  policy?: FeaturePolicy | null | undefined;
  /** Product this feature belongs to. Omit for a tenant-global feature. */
  productId?: ProductId | null | undefined;
  unit?: string | null | undefined;
  /** `VALUE` only. */
  value?: FeatureValueSpec | null | undefined;
}

/** Converts `CreateFeatureRequest` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreateFeatureRequestSerializer = {
  parse(json: any, path = "$"): CreateFeatureRequest {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "code",
        "description",
        "entitlement",
        "feature_type",
        "kind",
        "level",
        "limit",
        "name",
        "policy",
        "product_id",
        "unit",
        "value",
      ]),
      code: decodeString(json["code"], path, "code"),
      description:
        json["description"] != null
          ? decodeString(json["description"], path, "description")
          : json["description"],
      entitlement:
        json["entitlement"] != null
          ? EntitlementValueSerializer.parse(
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
      kind:
        json["kind"] != null
          ? FeatureKindSerializer.parse(json["kind"], decodePath(path, "kind"))
          : json["kind"],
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
      productId:
        json["product_id"] != null
          ? ProductIdSerializer.parse(json["product_id"], decodePath(path, "product_id"))
          : json["product_id"],
      unit:
        json["unit"] != null ? decodeString(json["unit"], path, "unit") : json["unit"],
      value:
        json["value"] != null
          ? FeatureValueSpecSerializer.parse(json["value"], decodePath(path, "value"))
          : json["value"],
    };
  },

  serialize(value: CreateFeatureRequest): any {
    return {
      ...extraProperties(value, [
        "code",
        "description",
        "entitlement",
        "featureType",
        "kind",
        "level",
        "limit",
        "name",
        "policy",
        "productId",
        "unit",
        "value",
      ]),
      code: value.code,
      description: value.description,
      entitlement:
        value.entitlement != null
          ? EntitlementValueSerializer.serialize(value.entitlement)
          : value.entitlement,
      feature_type:
        value.featureType != null
          ? FeatureTypeSerializer.serialize(value.featureType)
          : value.featureType,
      kind: value.kind != null ? FeatureKindSerializer.serialize(value.kind) : value.kind,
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
      product_id:
        value.productId != null
          ? ProductIdSerializer.serialize(value.productId)
          : value.productId,
      unit: value.unit,
      value:
        value.value != null
          ? FeatureValueSpecSerializer.serialize(value.value)
          : value.value,
    };
  },
};
