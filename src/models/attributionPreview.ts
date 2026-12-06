// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeDateTime,
  decodeInteger,
  decodeObject,
  decodeString,
} from "../decode.js";
/**
 * Where the last 7 days of the metric's usage would go, summed over up to 20 customers with
 * subscriptions for a resource (`sampled` when there are more): what each side's subscriptions
 * bill, each reading the metric's aggregation over its own events.
 */
export interface AttributionPreview {
  /**
   * The three quantities add up to the usage (a sum or count metric) and split it in shares.
   * False for latest, max, min, mean and distinct count: each is what its subscriptions bill,
   * and they don't add up to the usage.
   */
  additive: boolean;
  /** Billed by the customer's own subscriptions. */
  customerSubscriptions: string;
  /** The draft invoices the change recomputes. */
  draftInvoices: number;
  from: Date;
  /** Billed by no subscription. */
  notBilled: string;
  /** Billed by subscriptions for a resource. */
  resourceSubscriptions: string;
  sampled: boolean;
  sampledCustomers: number;
  until: Date;
}

/** Converts `AttributionPreview` values from (`parse`) and to (`serialize`) their JSON form. */
export const AttributionPreviewSerializer = {
  parse(json: any, path = "$"): AttributionPreview {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "additive",
        "customer_subscriptions",
        "draft_invoices",
        "from",
        "not_billed",
        "resource_subscriptions",
        "sampled",
        "sampled_customers",
        "until",
      ]),
      additive: decodeBoolean(json["additive"], path, "additive"),
      customerSubscriptions: decodeString(
        json["customer_subscriptions"],
        path,
        "customer_subscriptions"
      ),
      draftInvoices: decodeInteger(json["draft_invoices"], path, "draft_invoices"),
      from: decodeDateTime(json["from"], path, "from"),
      notBilled: decodeString(json["not_billed"], path, "not_billed"),
      resourceSubscriptions: decodeString(
        json["resource_subscriptions"],
        path,
        "resource_subscriptions"
      ),
      sampled: decodeBoolean(json["sampled"], path, "sampled"),
      sampledCustomers: decodeInteger(
        json["sampled_customers"],
        path,
        "sampled_customers"
      ),
      until: decodeDateTime(json["until"], path, "until"),
    };
  },

  serialize(value: AttributionPreview): any {
    return {
      ...extraProperties(value, [
        "additive",
        "customerSubscriptions",
        "draftInvoices",
        "from",
        "notBilled",
        "resourceSubscriptions",
        "sampled",
        "sampledCustomers",
        "until",
      ]),
      additive: value.additive,
      customer_subscriptions: value.customerSubscriptions,
      draft_invoices: value.draftInvoices,
      from: value.from,
      not_billed: value.notBilled,
      resource_subscriptions: value.resourceSubscriptions,
      sampled: value.sampled,
      sampled_customers: value.sampledCustomers,
      until: value.until,
    };
  },
};
