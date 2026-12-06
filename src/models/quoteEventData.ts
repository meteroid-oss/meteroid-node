// this file is @generated
import { extraProperties } from "../json.js";
import { decodeMap, decodeObject, decodePath, decodeString } from "../decode.js";
import { type CustomerRef, CustomerRefSerializer } from "./customerRef.js";
import { type QuoteId, QuoteIdSerializer } from "./quoteId.js";
import { type QuoteStatus, QuoteStatusSerializer } from "./quoteStatus.js";
import { type QuoteTotals, QuoteTotalsSerializer } from "./quoteTotals.js";
import { type SubscriptionRef, SubscriptionRefSerializer } from "./subscriptionRef.js";
/**
 * A quote's event: what it observed beside the quote as it reads when the event is processed.
 * A quote gone by then is named by its id and customer alone.
 */
export interface QuoteEventData {
  /** Values of the tenant's quote properties, by key. */
  customProperties?: { [key: string]: unknown } | undefined;
  customer: CustomerRef;
  hubspotDealId?: string | undefined;
  number?: string | undefined;
  /** The quote's id. */
  quote: QuoteId;
  /** The decline's or the cancellation's reason, or why the conversion failed. */
  reason?: string | undefined;
  status?: QuoteStatus | undefined;
  /** The subscription it created (`quote.converted`), or converted to. */
  subscription?: SubscriptionRef | undefined;
  totals?: QuoteTotals | undefined;
}

/** Converts `QuoteEventData` values from (`parse`) and to (`serialize`) their JSON form. */
export const QuoteEventDataSerializer = {
  parse(json: any, path = "$"): QuoteEventData {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "custom_properties",
        "customer",
        "hubspot_deal_id",
        "number",
        "quote",
        "reason",
        "status",
        "subscription",
        "totals",
      ]),
      customProperties:
        json["custom_properties"] != null
          ? decodeMap(
              json["custom_properties"],
              path,
              "custom_properties",
              (entry: any) => entry
            )
          : undefined,
      customer: CustomerRefSerializer.parse(
        json["customer"],
        decodePath(path, "customer")
      ),
      hubspotDealId:
        json["hubspot_deal_id"] != null
          ? decodeString(json["hubspot_deal_id"], path, "hubspot_deal_id")
          : undefined,
      number:
        json["number"] != null ? decodeString(json["number"], path, "number") : undefined,
      quote: QuoteIdSerializer.parse(json["quote"], decodePath(path, "quote")),
      reason:
        json["reason"] != null ? decodeString(json["reason"], path, "reason") : undefined,
      status:
        json["status"] != null
          ? QuoteStatusSerializer.parse(json["status"], decodePath(path, "status"))
          : undefined,
      subscription:
        json["subscription"] != null
          ? SubscriptionRefSerializer.parse(
              json["subscription"],
              decodePath(path, "subscription")
            )
          : undefined,
      totals:
        json["totals"] != null
          ? QuoteTotalsSerializer.parse(json["totals"], decodePath(path, "totals"))
          : undefined,
    };
  },

  serialize(value: QuoteEventData): any {
    return {
      ...extraProperties(value, [
        "customProperties",
        "customer",
        "hubspotDealId",
        "number",
        "quote",
        "reason",
        "status",
        "subscription",
        "totals",
      ]),
      custom_properties: value.customProperties,
      customer: CustomerRefSerializer.serialize(value.customer),
      hubspot_deal_id: value.hubspotDealId,
      number: value.number,
      quote: QuoteIdSerializer.serialize(value.quote),
      reason: value.reason,
      status:
        value.status != null ? QuoteStatusSerializer.serialize(value.status) : undefined,
      subscription:
        value.subscription != null
          ? SubscriptionRefSerializer.serialize(value.subscription)
          : undefined,
      totals:
        value.totals != null ? QuoteTotalsSerializer.serialize(value.totals) : undefined,
    };
  },
};
