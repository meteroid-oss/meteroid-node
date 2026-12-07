// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeDateTime,
  decodeInteger,
  decodeMap,
  decodeObject,
  decodeString,
} from "../decode.js";

export interface CustomerSignalSummary {
  /** expansion, risk, contracts or billing. */
  category: string;
  /** The built-in signal, e.g. `payment_failing` or `usage_collapse`. */
  code: string;
  /** What it measured, by signal. */
  evidence?: { [key: string]: unknown } | undefined;
  firedAt: Date;
  /** One per customer and window, raised then resolved. */
  id: string;
  /** The revenue at stake, signed, in `impact_currency`'s minor units. */
  impact?: number | undefined;
  impactCurrency?: string | undefined;
  name: string;
  /** When it was raised, escalated or resolved. */
  occurredAt: Date;
  /** The highest severity it reached. */
  peakSeverity?: string | undefined;
  /** info, warning or critical. */
  severity: string;
  windowDate: string;
}

/** Converts `CustomerSignalSummary` values from (`parse`) and to (`serialize`) their JSON form. */
export const CustomerSignalSummarySerializer = {
  parse(json: any, path = "$"): CustomerSignalSummary {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "category",
        "code",
        "evidence",
        "fired_at",
        "id",
        "impact",
        "impact_currency",
        "name",
        "occurred_at",
        "peak_severity",
        "severity",
        "window_date",
      ]),
      category: decodeString(json["category"], path, "category"),
      code: decodeString(json["code"], path, "code"),
      evidence:
        json["evidence"] != null
          ? decodeMap(json["evidence"], path, "evidence", (entry: any) => entry)
          : undefined,
      firedAt: decodeDateTime(json["fired_at"], path, "fired_at"),
      id: decodeString(json["id"], path, "id"),
      impact:
        json["impact"] != null
          ? decodeInteger(json["impact"], path, "impact")
          : undefined,
      impactCurrency:
        json["impact_currency"] != null
          ? decodeString(json["impact_currency"], path, "impact_currency")
          : undefined,
      name: decodeString(json["name"], path, "name"),
      occurredAt: decodeDateTime(json["occurred_at"], path, "occurred_at"),
      peakSeverity:
        json["peak_severity"] != null
          ? decodeString(json["peak_severity"], path, "peak_severity")
          : undefined,
      severity: decodeString(json["severity"], path, "severity"),
      windowDate: decodeString(json["window_date"], path, "window_date"),
    };
  },

  serialize(value: CustomerSignalSummary): any {
    return {
      ...extraProperties(value, [
        "category",
        "code",
        "evidence",
        "firedAt",
        "id",
        "impact",
        "impactCurrency",
        "name",
        "occurredAt",
        "peakSeverity",
        "severity",
        "windowDate",
      ]),
      category: value.category,
      code: value.code,
      evidence: value.evidence,
      fired_at: value.firedAt,
      id: value.id,
      impact: value.impact,
      impact_currency: value.impactCurrency,
      name: value.name,
      occurred_at: value.occurredAt,
      peak_severity: value.peakSeverity,
      severity: value.severity,
      window_date: value.windowDate,
    };
  },
};
