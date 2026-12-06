// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeDateTime,
  decodeInteger,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type VersionStatus, VersionStatusSerializer } from "./versionStatus.js";
/**
 * A version of a plan as listed, without its charges: read it whole with
 * `GET /plans/{id_or_code}?version=<number>`.
 */
export interface PlanVersionSummary {
  /** When the version was first written, as a draft. */
  createdAt: Date;
  /**
   * The version's default currency (ISO 4217). Unused for a plan that bills nothing (free,
   * or nothing priced): it is sold in every currency.
   */
  currency: string;
  /** 1 for the first version, counting up. */
  number: number;
  /** Draft, active or superseded. */
  status: VersionStatus;
}

/** Converts `PlanVersionSummary` values from (`parse`) and to (`serialize`) their JSON form. */
export const PlanVersionSummarySerializer = {
  parse(json: any, path = "$"): PlanVersionSummary {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["created_at", "currency", "number", "status"]),
      createdAt: decodeDateTime(json["created_at"], path, "created_at"),
      currency: decodeString(json["currency"], path, "currency"),
      number: decodeInteger(json["number"], path, "number"),
      status: VersionStatusSerializer.parse(json["status"], decodePath(path, "status")),
    };
  },

  serialize(value: PlanVersionSummary): any {
    return {
      ...extraProperties(value, ["createdAt", "currency", "number", "status"]),
      created_at: value.createdAt,
      currency: value.currency,
      number: value.number,
      status: VersionStatusSerializer.serialize(value.status),
    };
  },
};
