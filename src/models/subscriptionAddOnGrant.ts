// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeDateTime,
  decodeInteger,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type AddOnEnd, AddOnEndSerializer } from "./addOnEnd.js";
import { type AddOnRef, AddOnRefSerializer } from "./addOnRef.js";
import { type GrantDates, GrantDatesSerializer } from "./grantDates.js";
import { type OfferGrantId, OfferGrantIdSerializer } from "./offerGrantId.js";
import { type OfferGrantSource, OfferGrantSourceSerializer } from "./offerGrantSource.js";
import { type OfferGrantWindow, OfferGrantWindowSerializer } from "./offerGrantWindow.js";
import {
  type SubscriptionAddOnId,
  SubscriptionAddOnIdSerializer,
} from "./subscriptionAddOnId.js";
import {
  type SubscriptionGrantStatus,
  SubscriptionGrantStatusSerializer,
} from "./subscriptionGrantStatus.js";
/** An add-on grant on the subscription. */
export interface SubscriptionAddOnGrant {
  addOn: AddOnRef;
  appliedAt: Date;
  atEnd: AddOnEnd;
  dates: GrantDates;
  /** The offer's grant. */
  id: OfferGrantId;
  quantity: number;
  source: OfferGrantSource;
  status: SubscriptionGrantStatus;
  /** The add-on given; null once withdrawn before it started. */
  subscriptionAddOn: SubscriptionAddOnId | null;
  /** `add_on`: names this variant of `SubscriptionGrant`. */
  type: "add_on";
  window: OfferGrantWindow;
}

/** Converts `SubscriptionAddOnGrant` values from (`parse`) and to (`serialize`) their JSON form. */
export const SubscriptionAddOnGrantSerializer = {
  parse(json: any, path = "$"): SubscriptionAddOnGrant {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "add_on",
        "applied_at",
        "at_end",
        "dates",
        "id",
        "quantity",
        "source",
        "status",
        "subscription_add_on",
        "type",
        "window",
      ]),
      addOn: AddOnRefSerializer.parse(json["add_on"], decodePath(path, "add_on")),
      appliedAt: decodeDateTime(json["applied_at"], path, "applied_at"),
      atEnd: AddOnEndSerializer.parse(json["at_end"], decodePath(path, "at_end")),
      dates: GrantDatesSerializer.parse(json["dates"], decodePath(path, "dates")),
      id: OfferGrantIdSerializer.parse(json["id"], decodePath(path, "id")),
      quantity: decodeInteger(json["quantity"], path, "quantity"),
      source: OfferGrantSourceSerializer.parse(
        json["source"],
        decodePath(path, "source")
      ),
      status: SubscriptionGrantStatusSerializer.parse(
        json["status"],
        decodePath(path, "status")
      ),
      subscriptionAddOn:
        json["subscription_add_on"] != null
          ? SubscriptionAddOnIdSerializer.parse(
              json["subscription_add_on"],
              decodePath(path, "subscription_add_on")
            )
          : json["subscription_add_on"],
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "add_on")
          : "add_on",
      window: OfferGrantWindowSerializer.parse(
        json["window"],
        decodePath(path, "window")
      ),
    };
  },

  serialize(value: SubscriptionAddOnGrant): any {
    return {
      ...extraProperties(value, [
        "addOn",
        "appliedAt",
        "atEnd",
        "dates",
        "id",
        "quantity",
        "source",
        "status",
        "subscriptionAddOn",
        "type",
        "window",
      ]),
      add_on: AddOnRefSerializer.serialize(value.addOn),
      applied_at: value.appliedAt,
      at_end: AddOnEndSerializer.serialize(value.atEnd),
      dates: GrantDatesSerializer.serialize(value.dates),
      id: OfferGrantIdSerializer.serialize(value.id),
      quantity: value.quantity,
      source: OfferGrantSourceSerializer.serialize(value.source),
      status: SubscriptionGrantStatusSerializer.serialize(value.status),
      subscription_add_on:
        value.subscriptionAddOn != null
          ? SubscriptionAddOnIdSerializer.serialize(value.subscriptionAddOn)
          : value.subscriptionAddOn,
      type: value.type ?? "add_on",
      window: OfferGrantWindowSerializer.serialize(value.window),
    };
  },
};
