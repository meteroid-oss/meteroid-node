// this file is @generated
import { extraProperties } from "../json.js";
import { decodeBoolean, decodeObject, decodePath, decodeString } from "../decode.js";
import { type AmendmentSummary, AmendmentSummarySerializer } from "./amendmentSummary.js";
import { type PlanRef, PlanRefSerializer } from "./planRef.js";
import {
  type ScheduledChangeType,
  ScheduledChangeTypeSerializer,
} from "./scheduledChangeType.js";
import { type ScheduledEventId, ScheduledEventIdSerializer } from "./scheduledEventId.js";
/** A change waiting for its date. */
export interface ScheduledChange {
  /** What an amendment adds and removes. */
  amendment?: AmendmentSummary | undefined;
  /** The day it takes effect. */
  effectiveDate: string;
  /** The scheduled change's id, as a change made answers it in `scheduled_change`. */
  id: ScheduledEventId;
  /** Asked by the customer, from the portal, rather than by the tenant. */
  initiatedByCustomer: boolean;
  /** The plan a plan change moves to. */
  plan?: PlanRef | undefined;
  /** A cancellation's reason. */
  reason?: string | undefined;
  /** What it does. */
  type: ScheduledChangeType;
}

/** Converts `ScheduledChange` values from (`parse`) and to (`serialize`) their JSON form. */
export const ScheduledChangeSerializer = {
  parse(json: any, path = "$"): ScheduledChange {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "amendment",
        "effective_date",
        "id",
        "initiated_by_customer",
        "plan",
        "reason",
        "type",
      ]),
      amendment:
        json["amendment"] != null
          ? AmendmentSummarySerializer.parse(
              json["amendment"],
              decodePath(path, "amendment")
            )
          : undefined,
      effectiveDate: decodeString(json["effective_date"], path, "effective_date"),
      id: ScheduledEventIdSerializer.parse(json["id"], decodePath(path, "id")),
      initiatedByCustomer: decodeBoolean(
        json["initiated_by_customer"],
        path,
        "initiated_by_customer"
      ),
      plan:
        json["plan"] != null
          ? PlanRefSerializer.parse(json["plan"], decodePath(path, "plan"))
          : undefined,
      reason:
        json["reason"] != null ? decodeString(json["reason"], path, "reason") : undefined,
      type: ScheduledChangeTypeSerializer.parse(json["type"], decodePath(path, "type")),
    };
  },

  serialize(value: ScheduledChange): any {
    return {
      ...extraProperties(value, [
        "amendment",
        "effectiveDate",
        "id",
        "initiatedByCustomer",
        "plan",
        "reason",
        "type",
      ]),
      amendment:
        value.amendment != null
          ? AmendmentSummarySerializer.serialize(value.amendment)
          : undefined,
      effective_date: value.effectiveDate,
      id: ScheduledEventIdSerializer.serialize(value.id),
      initiated_by_customer: value.initiatedByCustomer,
      plan: value.plan != null ? PlanRefSerializer.serialize(value.plan) : undefined,
      reason: value.reason,
      type: ScheduledChangeTypeSerializer.serialize(value.type),
    };
  },
};
