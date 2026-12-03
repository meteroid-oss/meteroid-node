// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeDateTime,
  decodeInteger,
  decodeMap,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type CustomerId, CustomerIdSerializer } from "./customerId.js";
/** A customer's built-in signal raised, escalated or resolved. */
export interface CustomerSignalEventData {
  /** expansion, risk, contracts or billing. */
  category: string;
  /** The built-in signal, e.g. `payment_failing` or `usage_collapse`. */
  code: string;
  customerId: CustomerId;
  customerName?: string | null | undefined;
  /** What the signal measured, by signal. */
  evidence?: { [key: string]: unknown } | null | undefined;
  firedAt: Date;
  /** The revenue at stake, signed, in `impact_currency`'s minor units. */
  impactCents?: number | null | undefined;
  impactCurrency?: string | null | undefined;
  name: string;
  /** When it was raised, escalated or resolved. */
  occurredAt: Date;
  /** The highest severity the signal reached. */
  peakSeverity?: string | null | undefined;
  /** info, warning or critical. */
  severity: string;
  /** The signal: one per customer and window, raised then resolved. */
  signalId: string;
  windowDate: string;
}

/** Converts `CustomerSignalEventData` values from (`parse`) and to (`serialize`) their JSON form. */
export const CustomerSignalEventDataSerializer = {
  parse(json: any, path = "$"): CustomerSignalEventData {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "category",
        "code",
        "customer_id",
        "customer_name",
        "evidence",
        "fired_at",
        "impact_cents",
        "impact_currency",
        "name",
        "occurred_at",
        "peak_severity",
        "severity",
        "signal_id",
        "window_date",
      ]),
      category: decodeString(json["category"], path, "category"),
      code: decodeString(json["code"], path, "code"),
      customerId: CustomerIdSerializer.parse(
        json["customer_id"],
        decodePath(path, "customer_id")
      ),
      customerName:
        json["customer_name"] != null
          ? decodeString(json["customer_name"], path, "customer_name")
          : json["customer_name"],
      evidence:
        json["evidence"] != null
          ? decodeMap(json["evidence"], path, "evidence", (entry: any) => entry)
          : json["evidence"],
      firedAt: decodeDateTime(json["fired_at"], path, "fired_at"),
      impactCents:
        json["impact_cents"] != null
          ? decodeInteger(json["impact_cents"], path, "impact_cents")
          : json["impact_cents"],
      impactCurrency:
        json["impact_currency"] != null
          ? decodeString(json["impact_currency"], path, "impact_currency")
          : json["impact_currency"],
      name: decodeString(json["name"], path, "name"),
      occurredAt: decodeDateTime(json["occurred_at"], path, "occurred_at"),
      peakSeverity:
        json["peak_severity"] != null
          ? decodeString(json["peak_severity"], path, "peak_severity")
          : json["peak_severity"],
      severity: decodeString(json["severity"], path, "severity"),
      signalId: decodeString(json["signal_id"], path, "signal_id"),
      windowDate: decodeString(json["window_date"], path, "window_date"),
    };
  },

  serialize(value: CustomerSignalEventData): any {
    return {
      ...extraProperties(value, [
        "category",
        "code",
        "customerId",
        "customerName",
        "evidence",
        "firedAt",
        "impactCents",
        "impactCurrency",
        "name",
        "occurredAt",
        "peakSeverity",
        "severity",
        "signalId",
        "windowDate",
      ]),
      category: value.category,
      code: value.code,
      customer_id: CustomerIdSerializer.serialize(value.customerId),
      customer_name: value.customerName,
      evidence: value.evidence,
      fired_at: value.firedAt,
      impact_cents: value.impactCents,
      impact_currency: value.impactCurrency,
      name: value.name,
      occurred_at: value.occurredAt,
      peak_severity: value.peakSeverity,
      severity: value.severity,
      signal_id: value.signalId,
      window_date: value.windowDate,
    };
  },
};
