// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type LimitCountedBy, LimitCountedBySerializer } from "./limitCountedBy.js";
/** How a `LIMIT` feature is counted. */
export interface FeatureLimitSpec {
  countedBy: LimitCountedBy;
  /** `CREDITS` only. */
  creditUnitId?: string | null | undefined;
  metricId?: string | null | undefined;
}

/** Converts `FeatureLimitSpec` values from (`parse`) and to (`serialize`) their JSON form. */
export const FeatureLimitSpecSerializer = {
  parse(json: any, path = "$"): FeatureLimitSpec {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["counted_by", "credit_unit_id", "metric_id"]),
      countedBy: LimitCountedBySerializer.parse(
        json["counted_by"],
        decodePath(path, "counted_by")
      ),
      creditUnitId:
        json["credit_unit_id"] != null
          ? decodeString(json["credit_unit_id"], path, "credit_unit_id")
          : json["credit_unit_id"],
      metricId:
        json["metric_id"] != null
          ? decodeString(json["metric_id"], path, "metric_id")
          : json["metric_id"],
    };
  },

  serialize(value: FeatureLimitSpec): any {
    return {
      ...extraProperties(value, ["countedBy", "creditUnitId", "metricId"]),
      counted_by: LimitCountedBySerializer.serialize(value.countedBy),
      credit_unit_id: value.creditUnitId,
      metric_id: value.metricId,
    };
  },
};
