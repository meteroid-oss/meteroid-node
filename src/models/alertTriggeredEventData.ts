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
/** A monitor crossed its condition, or customers entered a signal's segment. */
export interface AlertTriggeredEventData {
  alert: AlertId;
  /** The customers a signal flagged, at most 100. */
  customers: CustomerId[];
  /** `monitor` or `signal`. */
  kind: string;
  metricKey: string;
  name: string;
  /** `INFO`, `WARNING` or `CRITICAL`. */
  severity: string;
  summary: string;
  triggeredAt: Date;
  /** The monitor's value; absent for a signal. */
  value?: number | undefined;
  windowDate: string;
}

/** Converts `AlertTriggeredEventData` values from (`parse`) and to (`serialize`) their JSON form. */
export const AlertTriggeredEventDataSerializer = {
  parse(json: any, path = "$"): AlertTriggeredEventData {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "alert",
        "customers",
        "kind",
        "metric_key",
        "name",
        "severity",
        "summary",
        "triggered_at",
        "value",
        "window_date",
      ]),
      alert: AlertIdSerializer.parse(json["alert"], decodePath(path, "alert")),
      customers: decodeList(
        json["customers"],
        path,
        "customers",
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
        json["value"] != null ? decodeNumber(json["value"], path, "value") : undefined,
      windowDate: decodeString(json["window_date"], path, "window_date"),
    };
  },

  serialize(value: AlertTriggeredEventData): any {
    return {
      ...extraProperties(value, [
        "alert",
        "customers",
        "kind",
        "metricKey",
        "name",
        "severity",
        "summary",
        "triggeredAt",
        "value",
        "windowDate",
      ]),
      alert: AlertIdSerializer.serialize(value.alert),
      customers: value.customers.map((item: any) => CustomerIdSerializer.serialize(item)),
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
