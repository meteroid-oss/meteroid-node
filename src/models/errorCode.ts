// this file is @generated
import { decodeString } from "../decode.js";

export const ErrorCode = {
  BadRequest: "BAD_REQUEST",
  NotFound: "NOT_FOUND",
  Conflict: "CONFLICT",
  Forbidden: "FORBIDDEN",
  Unauthorized: "UNAUTHORIZED",
  TokenExpired: "TOKEN_EXPIRED",
  TooManyRequests: "TOO_MANY_REQUESTS",
  InternalServerError: "INTERNAL_SERVER_ERROR",
  ResourceRequired: "RESOURCE_REQUIRED",
  NotSubscribed: "NOT_SUBSCRIBED",
  ResourceTypeArchived: "RESOURCE_TYPE_ARCHIVED",
  ResourceLimitReached: "RESOURCE_LIMIT_REACHED",
  ResourceHierarchyUnsupported: "RESOURCE_HIERARCHY_UNSUPPORTED",
  IdempotencyKeyReused: "IDEMPOTENCY_KEY_REUSED",
  StaleSet: "STALE_SET",
  ResourceKeyClash: "RESOURCE_KEY_CLASH",
} as const;
export type ErrorCode = (typeof ErrorCode)[keyof typeof ErrorCode];

/** Converts `ErrorCode` values from (`parse`) and to (`serialize`) their JSON form. */
export const ErrorCodeSerializer = {
  parse(json: any, path = "$"): ErrorCode {
    return decodeString(json, path) as ErrorCode;
  },

  serialize(value: ErrorCode | (string & {})): any {
    return value;
  },
};
