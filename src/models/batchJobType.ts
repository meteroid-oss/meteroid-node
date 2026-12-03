// this file is @generated
import { decodeString } from "../decode.js";

export const BatchJobType = {
  EventCsvImport: "EVENT_CSV_IMPORT",
  CustomerCsvImport: "CUSTOMER_CSV_IMPORT",
  SubscriptionCsvImport: "SUBSCRIPTION_CSV_IMPORT",
  SubscriptionPlanMigration: "SUBSCRIPTION_PLAN_MIGRATION",
  TaxReportExport: "TAX_REPORT_EXPORT",
} as const;
export type BatchJobType = (typeof BatchJobType)[keyof typeof BatchJobType];

/** Converts `BatchJobType` values from (`parse`) and to (`serialize`) their JSON form. */
export const BatchJobTypeSerializer = {
  parse(json: any, path = "$"): BatchJobType {
    return decodeString(json, path) as BatchJobType;
  },

  serialize(value: BatchJobType | (string & {})): any {
    return value;
  },
};
