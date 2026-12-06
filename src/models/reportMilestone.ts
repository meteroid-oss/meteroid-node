// this file is @generated
import { extraProperties } from "../json.js";
import { decodeMap, decodeObject, decodeString } from "../decode.js";
/** A milestone your product reports. */
export interface ReportMilestone {
  /** The code of one of your `reported` milestones. */
  code: string;
  /** Kept with the stamp, for your own reconciliation. */
  idempotencyKey?: string | null | undefined;
  /** When it happened (RFC 3339); now when left out. Not in the future. */
  occurredAt?: string | null | undefined;
  /** Kept with the stamp. */
  properties?: { [key: string]: unknown } | null | undefined;
}

/** Converts `ReportMilestone` values from (`parse`) and to (`serialize`) their JSON form. */
export const ReportMilestoneSerializer = {
  parse(json: any, path = "$"): ReportMilestone {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["code", "idempotency_key", "occurred_at", "properties"]),
      code: decodeString(json["code"], path, "code"),
      idempotencyKey:
        json["idempotency_key"] != null
          ? decodeString(json["idempotency_key"], path, "idempotency_key")
          : json["idempotency_key"],
      occurredAt:
        json["occurred_at"] != null
          ? decodeString(json["occurred_at"], path, "occurred_at")
          : json["occurred_at"],
      properties:
        json["properties"] != null
          ? decodeMap(json["properties"], path, "properties", (entry: any) => entry)
          : json["properties"],
    };
  },

  serialize(value: ReportMilestone): any {
    return {
      ...extraProperties(value, ["code", "idempotencyKey", "occurredAt", "properties"]),
      code: value.code,
      idempotency_key: value.idempotencyKey,
      occurred_at: value.occurredAt,
      properties: value.properties,
    };
  },
};
