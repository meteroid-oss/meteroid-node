// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject } from "../decode.js";
/** How many of its subscriptions stand where. */
export interface RolloutCounts {
  applied: number;
  blocked: number;
  changed: number;
  failed: number;
  leftOut: number;
  noticesSent: number;
  /** Being prepared, on its current settings. */
  preparing: number;
  ready: number;
  salesLed: number;
  selfServe: number;
  superseded: number;
  /** Ready, waiting for their owner's decision. */
  toReview: number;
  total: number;
  withdrawn: number;
  written: number;
}

/** Converts `RolloutCounts` values from (`parse`) and to (`serialize`) their JSON form. */
export const RolloutCountsSerializer = {
  parse(json: any, path = "$"): RolloutCounts {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "applied",
        "blocked",
        "changed",
        "failed",
        "left_out",
        "notices_sent",
        "preparing",
        "ready",
        "sales_led",
        "self_serve",
        "superseded",
        "to_review",
        "total",
        "withdrawn",
        "written",
      ]),
      applied: decodeInteger(json["applied"], path, "applied"),
      blocked: decodeInteger(json["blocked"], path, "blocked"),
      changed: decodeInteger(json["changed"], path, "changed"),
      failed: decodeInteger(json["failed"], path, "failed"),
      leftOut: decodeInteger(json["left_out"], path, "left_out"),
      noticesSent: decodeInteger(json["notices_sent"], path, "notices_sent"),
      preparing: decodeInteger(json["preparing"], path, "preparing"),
      ready: decodeInteger(json["ready"], path, "ready"),
      salesLed: decodeInteger(json["sales_led"], path, "sales_led"),
      selfServe: decodeInteger(json["self_serve"], path, "self_serve"),
      superseded: decodeInteger(json["superseded"], path, "superseded"),
      toReview: decodeInteger(json["to_review"], path, "to_review"),
      total: decodeInteger(json["total"], path, "total"),
      withdrawn: decodeInteger(json["withdrawn"], path, "withdrawn"),
      written: decodeInteger(json["written"], path, "written"),
    };
  },

  serialize(value: RolloutCounts): any {
    return {
      ...extraProperties(value, [
        "applied",
        "blocked",
        "changed",
        "failed",
        "leftOut",
        "noticesSent",
        "preparing",
        "ready",
        "salesLed",
        "selfServe",
        "superseded",
        "toReview",
        "total",
        "withdrawn",
        "written",
      ]),
      applied: value.applied,
      blocked: value.blocked,
      changed: value.changed,
      failed: value.failed,
      left_out: value.leftOut,
      notices_sent: value.noticesSent,
      preparing: value.preparing,
      ready: value.ready,
      sales_led: value.salesLed,
      self_serve: value.selfServe,
      superseded: value.superseded,
      to_review: value.toReview,
      total: value.total,
      withdrawn: value.withdrawn,
      written: value.written,
    };
  },
};
