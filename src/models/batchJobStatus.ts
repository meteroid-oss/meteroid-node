// this file is @generated
import { decodeString } from "../decode.js";

export const BatchJobStatus = {
  Pending: "PENDING",
  Chunking: "CHUNKING",
  Processing: "PROCESSING",
  Completed: "COMPLETED",
  CompletedWithErrors: "COMPLETED_WITH_ERRORS",
  Failed: "FAILED",
  Cancelled: "CANCELLED",
} as const;
export type BatchJobStatus = (typeof BatchJobStatus)[keyof typeof BatchJobStatus];

/** Converts `BatchJobStatus` values from (`parse`) and to (`serialize`) their JSON form. */
export const BatchJobStatusSerializer = {
  parse(json: any, path = "$"): BatchJobStatus {
    return decodeString(json, path) as BatchJobStatus;
  },

  serialize(value: BatchJobStatus | (string & {})): any {
    return value;
  },
};
