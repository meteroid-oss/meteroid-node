// this file is @generated
import { extraProperties } from "../json.js";
import { decodeBoolean, decodeObject, decodePath, decodeString } from "../decode.js";
import { type FeatureRef, FeatureRefSerializer } from "./featureRef.js";
import { type LevelResource, LevelResourceSerializer } from "./levelResource.js";
/** The count after a report. */
export interface AppCount {
  /** False for a report older than the last `set`: recorded, and changing nothing. */
  applied: boolean;
  count: string;
  feature: FeatureRef;
  /** The store had the key: its first answer, nothing applied again. */
  replayed: boolean;
  /** The resource counted; absent for the customer as a whole. */
  resource?: LevelResource | undefined;
}

/** Converts `AppCount` values from (`parse`) and to (`serialize`) their JSON form. */
export const AppCountSerializer = {
  parse(json: any, path = "$"): AppCount {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["applied", "count", "feature", "replayed", "resource"]),
      applied: decodeBoolean(json["applied"], path, "applied"),
      count: decodeString(json["count"], path, "count"),
      feature: FeatureRefSerializer.parse(json["feature"], decodePath(path, "feature")),
      replayed: decodeBoolean(json["replayed"], path, "replayed"),
      resource:
        json["resource"] != null
          ? LevelResourceSerializer.parse(json["resource"], decodePath(path, "resource"))
          : undefined,
    };
  },

  serialize(value: AppCount): any {
    return {
      ...extraProperties(value, ["applied", "count", "feature", "replayed", "resource"]),
      applied: value.applied,
      count: value.count,
      feature: FeatureRefSerializer.serialize(value.feature),
      replayed: value.replayed,
      resource:
        value.resource != null
          ? LevelResourceSerializer.serialize(value.resource)
          : undefined,
    };
  },
};
