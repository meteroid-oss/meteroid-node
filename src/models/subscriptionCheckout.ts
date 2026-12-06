// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import {
  type CheckoutSessionId,
  CheckoutSessionIdSerializer,
} from "./checkoutSessionId.js";
/** The checkout session a subscription created to activate on checkout waits on. */
export interface SubscriptionCheckout {
  /**
   * The session's id: `GET /checkout-sessions/{id}` reads it, and
   * `GET /checkout-sessions?subscription=` lists it.
   */
  id: CheckoutSessionId;
  /** The hosted page the customer pays on, while they can. */
  url?: string | undefined;
}

/** Converts `SubscriptionCheckout` values from (`parse`) and to (`serialize`) their JSON form. */
export const SubscriptionCheckoutSerializer = {
  parse(json: any, path = "$"): SubscriptionCheckout {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["id", "url"]),
      id: CheckoutSessionIdSerializer.parse(json["id"], decodePath(path, "id")),
      url: json["url"] != null ? decodeString(json["url"], path, "url") : undefined,
    };
  },

  serialize(value: SubscriptionCheckout): any {
    return {
      ...extraProperties(value, ["id", "url"]),
      id: CheckoutSessionIdSerializer.serialize(value.id),
      url: value.url,
    };
  },
};
