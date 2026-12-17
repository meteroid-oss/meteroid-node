// this file is @generated
import { extraProperties } from "../json.js";
import { decodeBoolean, decodeObject, decodeString } from "../decode.js";
/**
 * A cancellation waiting for its date: revoke it with `POST …/cancel/revoke` (or `DELETE
 * …/scheduled-changes/{id}`, the same).
 */
export interface Cancellation {
  /** The day the subscription ends. */
  effectiveDate: string;
  /** Asked by the customer, from the portal, rather than by the tenant. */
  initiatedByCustomer: boolean;
  /** The reason sent with it. */
  reason?: string | undefined;
}

/** Converts `Cancellation` values from (`parse`) and to (`serialize`) their JSON form. */
export const CancellationSerializer = {
  parse(json: any, path = "$"): Cancellation {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["effective_date", "initiated_by_customer", "reason"]),
      effectiveDate: decodeString(json["effective_date"], path, "effective_date"),
      initiatedByCustomer: decodeBoolean(
        json["initiated_by_customer"],
        path,
        "initiated_by_customer"
      ),
      reason:
        json["reason"] != null ? decodeString(json["reason"], path, "reason") : undefined,
    };
  },

  serialize(value: Cancellation): any {
    return {
      ...extraProperties(value, ["effectiveDate", "initiatedByCustomer", "reason"]),
      effective_date: value.effectiveDate,
      initiated_by_customer: value.initiatedByCustomer,
      reason: value.reason,
    };
  },
};
