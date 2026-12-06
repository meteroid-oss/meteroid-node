// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeDateTime,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type CustomerRef, CustomerRefSerializer } from "./customerRef.js";
import { type PriceChange, PriceChangeSerializer } from "./priceChange.js";
import { type RolloutReview, RolloutReviewSerializer } from "./rolloutReview.js";
import { type RolloutSegment, RolloutSegmentSerializer } from "./rolloutSegment.js";
import {
  type RolloutSegmentReason,
  RolloutSegmentReasonSerializer,
} from "./rolloutSegmentReason.js";
import {
  type RolloutSubscriptionStatus,
  RolloutSubscriptionStatusSerializer,
} from "./rolloutSubscriptionStatus.js";
import { type RolloutTrack, RolloutTrackSerializer } from "./rolloutTrack.js";
import { type SubscriptionRef, SubscriptionRefSerializer } from "./subscriptionRef.js";
/** One subscription of a rollout: where it stands and what it is, or was, written. */
export interface RolloutSubscription {
  appliedAt?: Date | undefined;
  customer: CustomerRef;
  /** Why it is left out, blocked, changed or withdrawn. */
  detail?: string | undefined;
  /** The day its customer is told. */
  noticeOn?: string | undefined;
  noticeSentAt?: Date | undefined;
  /** Whether its customer is sent the notice. */
  notify: boolean;
  /** What it is proposed, or was written; absent when left out or blocked. */
  priceChange?: PriceChange | undefined;
  review: RolloutReview;
  segment?: RolloutSegment | undefined;
  segmentReasons: RolloutSegmentReason[];
  status: RolloutSubscriptionStatus;
  subscription: SubscriptionRef;
  track?: RolloutTrack | undefined;
  writtenAt?: Date | undefined;
}

/** Converts `RolloutSubscription` values from (`parse`) and to (`serialize`) their JSON form. */
export const RolloutSubscriptionSerializer = {
  parse(json: any, path = "$"): RolloutSubscription {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "applied_at",
        "customer",
        "detail",
        "notice_on",
        "notice_sent_at",
        "notify",
        "price_change",
        "review",
        "segment",
        "segment_reasons",
        "status",
        "subscription",
        "track",
        "written_at",
      ]),
      appliedAt:
        json["applied_at"] != null
          ? decodeDateTime(json["applied_at"], path, "applied_at")
          : undefined,
      customer: CustomerRefSerializer.parse(
        json["customer"],
        decodePath(path, "customer")
      ),
      detail:
        json["detail"] != null ? decodeString(json["detail"], path, "detail") : undefined,
      noticeOn:
        json["notice_on"] != null
          ? decodeString(json["notice_on"], path, "notice_on")
          : undefined,
      noticeSentAt:
        json["notice_sent_at"] != null
          ? decodeDateTime(json["notice_sent_at"], path, "notice_sent_at")
          : undefined,
      notify: decodeBoolean(json["notify"], path, "notify"),
      priceChange:
        json["price_change"] != null
          ? PriceChangeSerializer.parse(
              json["price_change"],
              decodePath(path, "price_change")
            )
          : undefined,
      review: RolloutReviewSerializer.parse(json["review"], decodePath(path, "review")),
      segment:
        json["segment"] != null
          ? RolloutSegmentSerializer.parse(json["segment"], decodePath(path, "segment"))
          : undefined,
      segmentReasons: decodeList(
        json["segment_reasons"],
        path,
        "segment_reasons",
        (item: any, p: string, i: number) =>
          RolloutSegmentReasonSerializer.parse(item, decodePath(p, i))
      ),
      status: RolloutSubscriptionStatusSerializer.parse(
        json["status"],
        decodePath(path, "status")
      ),
      subscription: SubscriptionRefSerializer.parse(
        json["subscription"],
        decodePath(path, "subscription")
      ),
      track:
        json["track"] != null
          ? RolloutTrackSerializer.parse(json["track"], decodePath(path, "track"))
          : undefined,
      writtenAt:
        json["written_at"] != null
          ? decodeDateTime(json["written_at"], path, "written_at")
          : undefined,
    };
  },

  serialize(value: RolloutSubscription): any {
    return {
      ...extraProperties(value, [
        "appliedAt",
        "customer",
        "detail",
        "noticeOn",
        "noticeSentAt",
        "notify",
        "priceChange",
        "review",
        "segment",
        "segmentReasons",
        "status",
        "subscription",
        "track",
        "writtenAt",
      ]),
      applied_at: value.appliedAt,
      customer: CustomerRefSerializer.serialize(value.customer),
      detail: value.detail,
      notice_on: value.noticeOn,
      notice_sent_at: value.noticeSentAt,
      notify: value.notify,
      price_change:
        value.priceChange != null
          ? PriceChangeSerializer.serialize(value.priceChange)
          : undefined,
      review: RolloutReviewSerializer.serialize(value.review),
      segment:
        value.segment != null
          ? RolloutSegmentSerializer.serialize(value.segment)
          : undefined,
      segment_reasons: value.segmentReasons.map((item: any) =>
        RolloutSegmentReasonSerializer.serialize(item)
      ),
      status: RolloutSubscriptionStatusSerializer.serialize(value.status),
      subscription: SubscriptionRefSerializer.serialize(value.subscription),
      track:
        value.track != null ? RolloutTrackSerializer.serialize(value.track) : undefined,
      written_at: value.writtenAt,
    };
  },
};
