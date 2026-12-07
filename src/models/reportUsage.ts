// this file is @generated
import { extraProperties } from "../json.js";
import { decodeDateTime, decodeObject, decodePath, decodeString } from "../decode.js";
import { type ResourceName, ResourceNameSerializer } from "./resourceName.js";
/**
 * A count your app reports for a limit it counts: `set` the count, or `add` to it (negative to
 * remove), for the customer or for one resource.
 */
export interface ReportUsage {
  /** A change of the count. */
  add?: string | null | undefined;
  /** When the count was true; the time received by default. */
  at?: Date | null | undefined;
  /**
   * The resource counted, stored or not: `{"id": …}`, or `{"type": …, "key": …}`. Left out:
   * the customer as a whole.
   */
  resource?: ResourceName | null | undefined;
  /** The count now, not negative. */
  set?: string | null | undefined;
}

/** Converts `ReportUsage` values from (`parse`) and to (`serialize`) their JSON form. */
export const ReportUsageSerializer = {
  parse(json: any, path = "$"): ReportUsage {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["add", "at", "resource", "set"]),
      add: json["add"] != null ? decodeString(json["add"], path, "add") : json["add"],
      at: json["at"] != null ? decodeDateTime(json["at"], path, "at") : json["at"],
      resource:
        json["resource"] != null
          ? ResourceNameSerializer.parse(json["resource"], decodePath(path, "resource"))
          : json["resource"],
      set: json["set"] != null ? decodeString(json["set"], path, "set") : json["set"],
    };
  },

  serialize(value: ReportUsage): any {
    return {
      ...extraProperties(value, ["add", "at", "resource", "set"]),
      add: value.add,
      at: value.at,
      resource:
        value.resource != null
          ? ResourceNameSerializer.serialize(value.resource)
          : value.resource,
      set: value.set,
    };
  },
};
