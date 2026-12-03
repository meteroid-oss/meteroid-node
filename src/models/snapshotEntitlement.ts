// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath } from "../decode.js";
import {
  type EffectiveEntitlementValue,
  EffectiveEntitlementValueSerializer,
} from "./effectiveEntitlementValue.js";
import { type FeatureRef, FeatureRefSerializer } from "./featureRef.js";
import { type FeatureScope, FeatureScopeSerializer } from "./featureScope.js";
import { type SnapshotLevel, SnapshotLevelSerializer } from "./snapshotLevel.js";
/** `feature` and `value` keep the shape of the earlier list; `scope` and `levels` add each level. */
export interface SnapshotEntitlement {
  feature: FeatureRef;
  levels: SnapshotLevel[];
  scope: FeatureScope | (string & {});
  /** The feature's own level's value capped by the others, with its usage: always present. */
  value: EffectiveEntitlementValue;
}

/** Converts `SnapshotEntitlement` values from (`parse`) and to (`serialize`) their JSON form. */
export const SnapshotEntitlementSerializer = {
  parse(json: any, path = "$"): SnapshotEntitlement {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["feature", "levels", "scope", "value"]),
      feature: FeatureRefSerializer.parse(json["feature"], decodePath(path, "feature")),
      levels: decodeList(
        json["levels"],
        path,
        "levels",
        (item: any, p: string, i: number) =>
          SnapshotLevelSerializer.parse(item, decodePath(p, i))
      ),
      scope: FeatureScopeSerializer.parse(json["scope"], decodePath(path, "scope")),
      value: EffectiveEntitlementValueSerializer.parse(
        json["value"],
        decodePath(path, "value")
      ),
    };
  },

  serialize(value: SnapshotEntitlement): any {
    return {
      ...extraProperties(value, ["feature", "levels", "scope", "value"]),
      feature: FeatureRefSerializer.serialize(value.feature),
      levels: value.levels.map((item: any) => SnapshotLevelSerializer.serialize(item)),
      scope: FeatureScopeSerializer.serialize(value.scope),
      value: EffectiveEntitlementValueSerializer.serialize(value.value),
    };
  },
};
