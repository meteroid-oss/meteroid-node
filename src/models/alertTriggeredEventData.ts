// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeDateTime,
  decodeList,
  decodeNumber,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type AlertId, AlertIdSerializer } from "./alertId.js";
import { type CustomerId, CustomerIdSerializer } from "./customerId.js";

export interface AlertTriggeredEventData {
  alertId: AlertId;
  /** The customers a signal flagged, at most 100. */
  customerIds: CustomerId[];
  /** `monitor` (a metric crossing its condition) or `signal` (customers entering a segment). */
  kind: string;
  metricKey: string;
  name: string;
  /** `INFO`, `WARNING` or `CRITICAL`. */
  severity: string;
  summary: string;
  triggeredAt: Date;
  /** The monitor's value; absent for a signal. */
  value?: number | null | undefined;
  windowDate: string;
}

/** Converts `AlertTriggeredEventData` values from (`parse`) and to (`serialize`) their JSON form. */
export const AlertTriggeredEventDataSerializer = {
  parse(json: any, path = "$"): AlertTriggeredEventData {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "alert_id",
        "customer_ids",
        "kind",
        "metric_key",
        "name",
        "severity",
        "summary",
        "triggered_at",
        "value",
        "window_date",
      ]),
      alertId: AlertIdSerializer.parse(json["alert_id"], decodePath(path, "alert_id")),
      customerIds: decodeList(
        json["customer_ids"],
        path,
        "customer_ids",
        (item: any, p: string, i: number) =>
          CustomerIdSerializer.parse(item, decodePath(p, i))
      ),
      kind: decodeString(json["kind"], path, "kind"),
      metricKey: decodeString(json["metric_key"], path, "metric_key"),
      name: decodeString(json["name"], path, "name"),
      severity: decodeString(json["severity"], path, "severity"),
      summary: decodeString(json["summary"], path, "summary"),
      triggeredAt: decodeDateTime(json["triggered_at"], path, "triggered_at"),
      value:
        json["value"] != null
          ? decodeNumber(json["value"], path, "value")
          : json["value"],
      windowDate: decodeString(json["window_date"], path, "window_date"),
    };
  },

  serialize(value: AlertTriggeredEventData): any {
    return {
      ...extraProperties(value, [
        "alertId",
        "customerIds",
        "kind",
        "metricKey",
        "name",
        "severity",
        "summary",
        "triggeredAt",
        "value",
        "windowDate",
      ]),
      alert_id: AlertIdSerializer.serialize(value.alertId),
      customer_ids: value.customerIds.map((item: any) =>
        CustomerIdSerializer.serialize(item)
      ),
      kind: value.kind,
      metric_key: value.metricKey,
      name: value.name,
      severity: value.severity,
      summary: value.summary,
      triggered_at: value.triggeredAt,
      value: value.value,
      window_date: value.windowDate,
    };
  },
};
