// this file is @generated
import { extraProperties } from "../json.js";
import { decodeDateTime, decodeObject, decodePath, decodeString } from "../decode.js";
import { type CustomerRef, CustomerRefSerializer } from "./customerRef.js";
import { type Subscription, SubscriptionSerializer } from "./subscription.js";
import { type TrialStatus, TrialStatusSerializer } from "./trialStatus.js";
/**
 * A subscription's trial ended, and where it stands (`status`). Sent again when a trial
 * awaiting a payment or a decision resolves.
 */
export interface TrialEndedEventData {
  customer: CustomerRef;
  /** The trial's end, exclusive. */
  endDate: string;
  /** When it ended. */
  endedAt: Date;
  /** Where it stands once ended. */
  status: TrialStatus;
  /** The subscription, as `GET /subscriptions/{id}` reads it. */
  subscription: Subscription;
}

/** Converts `TrialEndedEventData` values from (`parse`) and to (`serialize`) their JSON form. */
export const TrialEndedEventDataSerializer = {
  parse(json: any, path = "$"): TrialEndedEventData {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "customer",
        "end_date",
        "ended_at",
        "status",
        "subscription",
      ]),
      customer: CustomerRefSerializer.parse(
        json["customer"],
        decodePath(path, "customer")
      ),
      endDate: decodeString(json["end_date"], path, "end_date"),
      endedAt: decodeDateTime(json["ended_at"], path, "ended_at"),
      status: TrialStatusSerializer.parse(json["status"], decodePath(path, "status")),
      subscription: SubscriptionSerializer.parse(
        json["subscription"],
        decodePath(path, "subscription")
      ),
    };
  },

  serialize(value: TrialEndedEventData): any {
    return {
      ...extraProperties(value, [
        "customer",
        "endDate",
        "endedAt",
        "status",
        "subscription",
      ]),
      customer: CustomerRefSerializer.serialize(value.customer),
      end_date: value.endDate,
      ended_at: value.endedAt,
      status: TrialStatusSerializer.serialize(value.status),
      subscription: SubscriptionSerializer.serialize(value.subscription),
    };
  },
};
