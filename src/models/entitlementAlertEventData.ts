// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeDateTime,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type AlertPeriod, AlertPeriodSerializer } from "./alertPeriod.js";
import { type CustomerRef, CustomerRefSerializer } from "./customerRef.js";
import { type FeatureRef, FeatureRefSerializer } from "./featureRef.js";
import { type LevelKind, LevelKindSerializer } from "./levelKind.js";
import { type LevelResource, LevelResourceSerializer } from "./levelResource.js";
import { type SubscriptionRef, SubscriptionRefSerializer } from "./subscriptionRef.js";
/**
 * A feature's usage reached a percentage of its limit (`entitlement.usage_threshold_reached`),
 * or the limit itself (`entitlement.limit_reached`).
 */
export interface EntitlementAlertEventData {
  asOf: Date;
  customer: CustomerRef;
  /** Always false: usage is aggregated asynchronously. */
  exact: boolean;
  feature: FeatureRef;
  /**
   * Where the threshold was crossed: across the customer, or for one of its resources (`resource`).
   * Absent on an alert recorded before resources.
   */
  level?: LevelKind | undefined;
  limit: string;
  /** The metric counting the usage; absent for a limit your app counts. */
  metricCode?: string | undefined;
  period: AlertPeriod;
  /** With `level: resource_type`: the resource whose limit the usage crossed. */
  resource?: LevelResource | undefined;
  subscription?: SubscriptionRef | undefined;
  /**
   * The percent of the limit crossed, `"100"` the limit itself. Rely on it rather than on
   * the order of arrival.
   */
  thresholdPercent: string;
  used: string;
}

/** Converts `EntitlementAlertEventData` values from (`parse`) and to (`serialize`) their JSON form. */
export const EntitlementAlertEventDataSerializer = {
  parse(json: any, path = "$"): EntitlementAlertEventData {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "as_of",
        "customer",
        "exact",
        "feature",
        "level",
        "limit",
        "metric_code",
        "period",
        "resource",
        "subscription",
        "threshold_percent",
        "used",
      ]),
      asOf: decodeDateTime(json["as_of"], path, "as_of"),
      customer: CustomerRefSerializer.parse(
        json["customer"],
        decodePath(path, "customer")
      ),
      exact: decodeBoolean(json["exact"], path, "exact"),
      feature: FeatureRefSerializer.parse(json["feature"], decodePath(path, "feature")),
      level:
        json["level"] != null
          ? LevelKindSerializer.parse(json["level"], decodePath(path, "level"))
          : undefined,
      limit: decodeString(json["limit"], path, "limit"),
      metricCode:
        json["metric_code"] != null
          ? decodeString(json["metric_code"], path, "metric_code")
          : undefined,
      period: AlertPeriodSerializer.parse(json["period"], decodePath(path, "period")),
      resource:
        json["resource"] != null
          ? LevelResourceSerializer.parse(json["resource"], decodePath(path, "resource"))
          : undefined,
      subscription:
        json["subscription"] != null
          ? SubscriptionRefSerializer.parse(
              json["subscription"],
              decodePath(path, "subscription")
            )
          : undefined,
      thresholdPercent: decodeString(
        json["threshold_percent"],
        path,
        "threshold_percent"
      ),
      used: decodeString(json["used"], path, "used"),
    };
  },

  serialize(value: EntitlementAlertEventData): any {
    return {
      ...extraProperties(value, [
        "asOf",
        "customer",
        "exact",
        "feature",
        "level",
        "limit",
        "metricCode",
        "period",
        "resource",
        "subscription",
        "thresholdPercent",
        "used",
      ]),
      as_of: value.asOf,
      customer: CustomerRefSerializer.serialize(value.customer),
      exact: value.exact,
      feature: FeatureRefSerializer.serialize(value.feature),
      level: value.level != null ? LevelKindSerializer.serialize(value.level) : undefined,
      limit: value.limit,
      metric_code: value.metricCode,
      period: AlertPeriodSerializer.serialize(value.period),
      resource:
        value.resource != null
          ? LevelResourceSerializer.serialize(value.resource)
          : undefined,
      subscription:
        value.subscription != null
          ? SubscriptionRefSerializer.serialize(value.subscription)
          : undefined,
      threshold_percent: value.thresholdPercent,
      used: value.used,
    };
  },
};
