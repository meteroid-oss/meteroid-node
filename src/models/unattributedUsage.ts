// this file is @generated
import { extraProperties } from "../json.js";
import { decodeDateTime, decodeList, decodeObject, decodePath } from "../decode.js";
import {
  type UnattributedMetricUsage,
  UnattributedMetricUsageSerializer,
} from "./unattributedMetricUsage.js";
/** A customer's usage over `[from, to)` that no subscription bills. */
export interface UnattributedUsage {
  /** The start, inclusive. */
  from: Date;
  /** The stretches of usage no subscription bills, by metric. */
  metrics: UnattributedMetricUsage[];
  /** The end, exclusive. */
  to: Date;
}

/** Converts `UnattributedUsage` values from (`parse`) and to (`serialize`) their JSON form. */
export const UnattributedUsageSerializer = {
  parse(json: any, path = "$"): UnattributedUsage {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["from", "metrics", "to"]),
      from: decodeDateTime(json["from"], path, "from"),
      metrics: decodeList(
        json["metrics"],
        path,
        "metrics",
        (item: any, p: string, i: number) =>
          UnattributedMetricUsageSerializer.parse(item, decodePath(p, i))
      ),
      to: decodeDateTime(json["to"], path, "to"),
    };
  },

  serialize(value: UnattributedUsage): any {
    return {
      ...extraProperties(value, ["from", "metrics", "to"]),
      from: value.from,
      metrics: value.metrics.map((item: any) =>
        UnattributedMetricUsageSerializer.serialize(item)
      ),
      to: value.to,
    };
  },
};
