// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeDateTime,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type CouponRef, CouponRefSerializer } from "./couponRef.js";
import { type OfferRef, OfferRefSerializer } from "./offerRef.js";
import { type PlanRef, PlanRefSerializer } from "./planRef.js";
import { type RetentionOfferId, RetentionOfferIdSerializer } from "./retentionOfferId.js";
import {
  type RetentionOfferKind,
  RetentionOfferKindSerializer,
} from "./retentionOfferKind.js";
/** An offer the cancel flow makes for the reasons naming it. */
export interface RetentionOfferDefinition {
  archived: boolean;
  archivedAt: Date | null;
  /** A `coupon` offer's coupon. */
  coupon: CouponRef | null;
  createdAt: Date;
  description: string;
  id: RetentionOfferId;
  /** Fixed once created. */
  kind: RetentionOfferKind;
  /** A `catalog_offer` offer's offer, or the offer a `coupon` offer's coupon gives. */
  offer: OfferRef | null;
  /**
   * A `plan_change` offer's plan, with the option it moves to; no option: the subscription's
   * own when sold in its currency, else the one billing on the same period, else the first.
   */
  plan: PlanRef | null;
  /** What the customer reads first. */
  title: string;
  /**
   * Its coupon or offer is archived, or its plan no longer sells its option: the flow skips
   * it.
   */
  unavailable: boolean;
  updatedAt: Date;
}

/** Converts `RetentionOfferDefinition` values from (`parse`) and to (`serialize`) their JSON form. */
export const RetentionOfferDefinitionSerializer = {
  parse(json: any, path = "$"): RetentionOfferDefinition {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "archived",
        "archived_at",
        "coupon",
        "created_at",
        "description",
        "id",
        "kind",
        "offer",
        "plan",
        "title",
        "unavailable",
        "updated_at",
      ]),
      archived: decodeBoolean(json["archived"], path, "archived"),
      archivedAt:
        json["archived_at"] != null
          ? decodeDateTime(json["archived_at"], path, "archived_at")
          : json["archived_at"],
      coupon:
        json["coupon"] != null
          ? CouponRefSerializer.parse(json["coupon"], decodePath(path, "coupon"))
          : json["coupon"],
      createdAt: decodeDateTime(json["created_at"], path, "created_at"),
      description: decodeString(json["description"], path, "description"),
      id: RetentionOfferIdSerializer.parse(json["id"], decodePath(path, "id")),
      kind: RetentionOfferKindSerializer.parse(json["kind"], decodePath(path, "kind")),
      offer:
        json["offer"] != null
          ? OfferRefSerializer.parse(json["offer"], decodePath(path, "offer"))
          : json["offer"],
      plan:
        json["plan"] != null
          ? PlanRefSerializer.parse(json["plan"], decodePath(path, "plan"))
          : json["plan"],
      title: decodeString(json["title"], path, "title"),
      unavailable: decodeBoolean(json["unavailable"], path, "unavailable"),
      updatedAt: decodeDateTime(json["updated_at"], path, "updated_at"),
    };
  },

  serialize(value: RetentionOfferDefinition): any {
    return {
      ...extraProperties(value, [
        "archived",
        "archivedAt",
        "coupon",
        "createdAt",
        "description",
        "id",
        "kind",
        "offer",
        "plan",
        "title",
        "unavailable",
        "updatedAt",
      ]),
      archived: value.archived,
      archived_at: value.archivedAt,
      coupon:
        value.coupon != null ? CouponRefSerializer.serialize(value.coupon) : value.coupon,
      created_at: value.createdAt,
      description: value.description,
      id: RetentionOfferIdSerializer.serialize(value.id),
      kind: RetentionOfferKindSerializer.serialize(value.kind),
      offer:
        value.offer != null ? OfferRefSerializer.serialize(value.offer) : value.offer,
      plan: value.plan != null ? PlanRefSerializer.serialize(value.plan) : value.plan,
      title: value.title,
      unavailable: value.unavailable,
      updated_at: value.updatedAt,
    };
  },
};
