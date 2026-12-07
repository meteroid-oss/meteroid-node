// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  parseJson,
  UpdateSubscriptionSerializer,
  CancelSubscriptionSerializer,
} from "../../src/index.js";
import { mock } from "./mock.js";

test("subscriptions.list", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"data":[{"activation":"on_start","billing_day_anchor":-2147483648,"cadence":"semiannual","created_at":"2024-03-15T10:30:45.123+02:00","currency":"sample","currency_provisional":true,"current_period":{"start":"1999-12-31"},"custom_properties":{"alpha":{"key":"value","count":3,"ratio":0.5,"flags":[true,false],"nested":{"ok":true}}},"customer":{"id":"customer_id_12","name":"sample"},"dates":{"start_date":"2024-02-29"},"grants":[{"type":"discount","add_ons":[{"code":"sample","id":"add_on_id_32"}],"applied_at":"2023-12-31T23:59:59.999-05:30","applied_coupon":"applied_coupon_id_64","dates":{"end_date":"2024-02-29","start_date":"1999-12-31"},"discount":{"type":"percentage","percent":"12345.6789"},"id":"offer_grant_id_14","source":{"coupon":{"code":"sample","id":"coupon_id_77"},"offer":{"code":"sample","id":"offer_id_73","name":"sample"},"type":"retention"},"status":"withdrawn","window":{"duration":{"type":"forever"},"from":"start"}}],"id":"subscription_id_23","invoicing":{"auto_finalize":false,"charge_automatically":true,"net_terms":2147483647},"mrr":{"amount":9007199254740993,"currency":"sample"},"plan":{"code":"sample","id":"plan_id_47"},"status":"trial_active","tax_inclusive":true,"updated_at":"2023-12-31T23:59:59.999-05:30"}],"has_more":true,"next_cursor":"sample"}',
  });
  await client.subscriptions.list();
  assert.deepEqual(requests, ["GET /api/v2/subscriptions"]);
});

test("subscriptions.retrieve", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"activation":"on_start","billing_day_anchor":-2147483648,"cadence":"semiannual","created_at":"2024-03-15T10:30:45.123+02:00","currency":"sample","currency_provisional":true,"current_period":{"start":"1999-12-31"},"custom_properties":{"alpha":{"key":"value","count":3,"ratio":0.5,"flags":[true,false],"nested":{"ok":true}}},"customer":{"id":"customer_id_12","name":"sample"},"dates":{"start_date":"2024-02-29"},"grants":[{"type":"discount","add_ons":[{"code":"sample","id":"add_on_id_32"}],"applied_at":"2023-12-31T23:59:59.999-05:30","applied_coupon":"applied_coupon_id_64","dates":{"end_date":"2024-02-29","start_date":"1999-12-31"},"discount":{"type":"percentage","percent":"12345.6789"},"id":"offer_grant_id_14","source":{"coupon":{"code":"sample","id":"coupon_id_77"},"offer":{"code":"sample","id":"offer_id_73","name":"sample"},"type":"retention"},"status":"withdrawn","window":{"duration":{"type":"forever"},"from":"start"}}],"id":"subscription_id_23","invoicing":{"auto_finalize":false,"charge_automatically":true,"net_terms":2147483647},"mrr":{"amount":9007199254740993,"currency":"sample"},"plan":{"code":"sample","id":"plan_id_47"},"status":"trial_active","tax_inclusive":true,"updated_at":"2023-12-31T23:59:59.999-05:30","add_ons":[{"add_on":{"code":"sample","id":"add_on_id_41"},"name":"sample","quantity":-123456789}],"charges":[{"product":"sample","origin":"plan"}],"coupons":[{"coupon":{"code":"sample","id":"coupon_id_30"},"redeemed_at":"2023-12-31T23:59:59.999-05:30","status":"withdrawn"}],"entitlement_overrides":[{"created_at":"2024-03-15T10:30:45.123+02:00","effect":"set","feature":"sample","id":"entitlement_id_14","level":"resource_type","owner":{"id":"sample","type":"feature_everyone"},"updated_at":"2023-12-31T23:59:59.999-05:30","value":{"type":"on"}}],"levels":{"alpha":"-0.000123"},"metrics_not_attributed":["sample"],"quantities":{"alpha":{"held":"12345.6789","pending":[{"effective_at":"2023-12-31T23:59:59.999-05:30","value":"-0.000123"}]}},"schedule":[{"effective_date":"2024-02-29","id":"scheduled_event_id_94","initiated_by_customer":false,"type":"cancellation"}],"warnings":["sample"]}',
  });
  await client.subscriptions.retrieve("id_or_external_id");
  assert.deepEqual(requests, ["GET /api/v2/subscriptions/id_or_external_id"]);
});

test("subscriptions.update", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"activation":"on_start","billing_day_anchor":-2147483648,"cadence":"semiannual","created_at":"2024-03-15T10:30:45.123+02:00","currency":"sample","currency_provisional":true,"current_period":{"start":"1999-12-31"},"custom_properties":{"alpha":{"key":"value","count":3,"ratio":0.5,"flags":[true,false],"nested":{"ok":true}}},"customer":{"id":"customer_id_12","name":"sample"},"dates":{"start_date":"2024-02-29"},"grants":[{"type":"discount","add_ons":[{"code":"sample","id":"add_on_id_32"}],"applied_at":"2023-12-31T23:59:59.999-05:30","applied_coupon":"applied_coupon_id_64","dates":{"end_date":"2024-02-29","start_date":"1999-12-31"},"discount":{"type":"percentage","percent":"12345.6789"},"id":"offer_grant_id_14","source":{"coupon":{"code":"sample","id":"coupon_id_77"},"offer":{"code":"sample","id":"offer_id_73","name":"sample"},"type":"retention"},"status":"withdrawn","window":{"duration":{"type":"forever"},"from":"start"}}],"id":"subscription_id_23","invoicing":{"auto_finalize":false,"charge_automatically":true,"net_terms":2147483647},"mrr":{"amount":9007199254740993,"currency":"sample"},"plan":{"code":"sample","id":"plan_id_47"},"status":"trial_active","tax_inclusive":true,"updated_at":"2023-12-31T23:59:59.999-05:30","add_ons":[{"add_on":{"code":"sample","id":"add_on_id_41"},"name":"sample","quantity":-123456789}],"charges":[{"product":"sample","origin":"plan"}],"coupons":[{"coupon":{"code":"sample","id":"coupon_id_30"},"redeemed_at":"2023-12-31T23:59:59.999-05:30","status":"withdrawn"}],"entitlement_overrides":[{"created_at":"2024-03-15T10:30:45.123+02:00","effect":"set","feature":"sample","id":"entitlement_id_14","level":"resource_type","owner":{"id":"sample","type":"feature_everyone"},"updated_at":"2023-12-31T23:59:59.999-05:30","value":{"type":"on"}}],"levels":{"alpha":"-0.000123"},"metrics_not_attributed":["sample"],"quantities":{"alpha":{"held":"12345.6789","pending":[{"effective_at":"2023-12-31T23:59:59.999-05:30","value":"-0.000123"}]}},"schedule":[{"effective_date":"2024-02-29","id":"scheduled_event_id_94","initiated_by_customer":false,"type":"cancellation"}],"warnings":["sample"]}',
  });
  await client.subscriptions.update(
    "id_or_external_id",
    UpdateSubscriptionSerializer.parse(parseJson("{}"))
  );
  assert.deepEqual(requests, ["PATCH /api/v2/subscriptions/id_or_external_id"]);
});

test("subscriptions.preview_cancellation", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"direction":"downgrade","documents":[{"currency":"sample","lines":[{"amount":9007199254740993,"end_date":"1999-12-31","id":"sample","kind":"credit","name":"sample","prorated":true,"start_date":"2024-02-29","tax":9007199254740993,"tax_rate":"12345.6789","taxable_amount":9007199254740993,"total":9007199254740993}],"total":9007199254740993,"type":"invoice"}],"effective_date":"2024-02-29","incomplete":false,"subscription_after":{"activation":"on_start","billing_day_anchor":2147483647,"cadence":"quarterly","created_at":"2024-03-15T10:30:45.123+02:00","currency":"sample","currency_provisional":true,"current_period":{"start":"1999-12-31"},"custom_properties":{"alpha":{"key":"value","count":3,"ratio":0.5,"flags":[true,false],"nested":{"ok":true}}},"customer":{"id":"customer_id_16","name":"sample"},"dates":{"start_date":"1999-12-31"},"grants":[{"type":"discount","add_ons":[{"code":"sample","id":"add_on_id_47"}],"applied_at":"2023-12-31T23:59:59.999-05:30","applied_coupon":"applied_coupon_id_91","dates":{"end_date":null,"start_date":"1999-12-31"},"discount":{"type":"percentage","percent":"12345.6789"},"id":"offer_grant_id_67","source":{"coupon":null,"offer":{"code":"sample","id":"offer_id_67","name":"sample"},"type":"quote"},"status":"ended","window":{"duration":{"type":"forever"},"from":"billing_start"}}],"id":"subscription_id_53","invoicing":{"auto_finalize":true,"charge_automatically":false,"net_terms":-2147483648},"mrr":{"amount":-9007199254740993,"currency":"sample"},"plan":{"code":"sample","id":"plan_id_61"},"status":"pending_activation","tax_inclusive":true,"updated_at":"2023-12-31T23:59:59.999-05:30","add_ons":[{"add_on":{"code":"sample","id":"add_on_id_24"},"name":"sample","quantity":123456789}],"charges":[{"product":"sample","origin":"amendment"}],"coupons":[{"coupon":{"code":"sample","id":"coupon_id_90"},"redeemed_at":"2024-03-15T10:30:45.123+02:00","status":"ended"}],"entitlement_overrides":[{"created_at":"2024-03-15T10:30:45.123+02:00","effect":"cap_at","feature":"sample","id":"entitlement_id_21","level":"customer","owner":{"id":"sample","type":"customer"},"updated_at":"2023-12-31T23:59:59.999-05:30","value":{"type":"on"}}],"levels":{"alpha":"12345.6789"},"metrics_not_attributed":["sample"],"quantities":{"alpha":{"held":"-0.000123","pending":[{"effective_at":"2023-12-31T23:59:59.999-05:30","value":"12345.6789"}]}},"schedule":[{"effective_date":"2024-02-29","id":"scheduled_event_id_1","initiated_by_customer":false,"type":"plan_change"}],"warnings":["sample"]},"when":"date"}',
  });
  await client.subscriptions.previewCancellation(
    "id_or_external_id",
    CancelSubscriptionSerializer.parse(parseJson("{}"))
  );
  assert.deepEqual(requests, [
    "POST /api/v2/subscriptions/id_or_external_id/cancel/preview",
  ]);
});

test("subscriptions.revoke_cancellation", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"activation":"on_start","billing_day_anchor":-2147483648,"cadence":"semiannual","created_at":"2024-03-15T10:30:45.123+02:00","currency":"sample","currency_provisional":true,"current_period":{"start":"1999-12-31"},"custom_properties":{"alpha":{"key":"value","count":3,"ratio":0.5,"flags":[true,false],"nested":{"ok":true}}},"customer":{"id":"customer_id_12","name":"sample"},"dates":{"start_date":"2024-02-29"},"grants":[{"type":"discount","add_ons":[{"code":"sample","id":"add_on_id_32"}],"applied_at":"2023-12-31T23:59:59.999-05:30","applied_coupon":"applied_coupon_id_64","dates":{"end_date":"2024-02-29","start_date":"1999-12-31"},"discount":{"type":"percentage","percent":"12345.6789"},"id":"offer_grant_id_14","source":{"coupon":{"code":"sample","id":"coupon_id_77"},"offer":{"code":"sample","id":"offer_id_73","name":"sample"},"type":"retention"},"status":"withdrawn","window":{"duration":{"type":"forever"},"from":"start"}}],"id":"subscription_id_23","invoicing":{"auto_finalize":false,"charge_automatically":true,"net_terms":2147483647},"mrr":{"amount":9007199254740993,"currency":"sample"},"plan":{"code":"sample","id":"plan_id_47"},"status":"trial_active","tax_inclusive":true,"updated_at":"2023-12-31T23:59:59.999-05:30","add_ons":[{"add_on":{"code":"sample","id":"add_on_id_41"},"name":"sample","quantity":-123456789}],"charges":[{"product":"sample","origin":"plan"}],"coupons":[{"coupon":{"code":"sample","id":"coupon_id_30"},"redeemed_at":"2023-12-31T23:59:59.999-05:30","status":"withdrawn"}],"entitlement_overrides":[{"created_at":"2024-03-15T10:30:45.123+02:00","effect":"set","feature":"sample","id":"entitlement_id_14","level":"resource_type","owner":{"id":"sample","type":"feature_everyone"},"updated_at":"2023-12-31T23:59:59.999-05:30","value":{"type":"on"}}],"levels":{"alpha":"-0.000123"},"metrics_not_attributed":["sample"],"quantities":{"alpha":{"held":"12345.6789","pending":[{"effective_at":"2023-12-31T23:59:59.999-05:30","value":"-0.000123"}]}},"schedule":[{"effective_date":"2024-02-29","id":"scheduled_event_id_94","initiated_by_customer":false,"type":"cancellation"}],"warnings":["sample"]}',
  });
  await client.subscriptions.revokeCancellation("id_or_external_id");
  assert.deepEqual(requests, [
    "POST /api/v2/subscriptions/id_or_external_id/cancel/revoke",
  ]);
});

test("subscriptions.end_grant", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"activation":"on_start","billing_day_anchor":-2147483648,"cadence":"semiannual","created_at":"2024-03-15T10:30:45.123+02:00","currency":"sample","currency_provisional":true,"current_period":{"start":"1999-12-31"},"custom_properties":{"alpha":{"key":"value","count":3,"ratio":0.5,"flags":[true,false],"nested":{"ok":true}}},"customer":{"id":"customer_id_12","name":"sample"},"dates":{"start_date":"2024-02-29"},"grants":[{"type":"discount","add_ons":[{"code":"sample","id":"add_on_id_32"}],"applied_at":"2023-12-31T23:59:59.999-05:30","applied_coupon":"applied_coupon_id_64","dates":{"end_date":"2024-02-29","start_date":"1999-12-31"},"discount":{"type":"percentage","percent":"12345.6789"},"id":"offer_grant_id_14","source":{"coupon":{"code":"sample","id":"coupon_id_77"},"offer":{"code":"sample","id":"offer_id_73","name":"sample"},"type":"retention"},"status":"withdrawn","window":{"duration":{"type":"forever"},"from":"start"}}],"id":"subscription_id_23","invoicing":{"auto_finalize":false,"charge_automatically":true,"net_terms":2147483647},"mrr":{"amount":9007199254740993,"currency":"sample"},"plan":{"code":"sample","id":"plan_id_47"},"status":"trial_active","tax_inclusive":true,"updated_at":"2023-12-31T23:59:59.999-05:30","add_ons":[{"add_on":{"code":"sample","id":"add_on_id_41"},"name":"sample","quantity":-123456789}],"charges":[{"product":"sample","origin":"plan"}],"coupons":[{"coupon":{"code":"sample","id":"coupon_id_30"},"redeemed_at":"2023-12-31T23:59:59.999-05:30","status":"withdrawn"}],"entitlement_overrides":[{"created_at":"2024-03-15T10:30:45.123+02:00","effect":"set","feature":"sample","id":"entitlement_id_14","level":"resource_type","owner":{"id":"sample","type":"feature_everyone"},"updated_at":"2023-12-31T23:59:59.999-05:30","value":{"type":"on"}}],"levels":{"alpha":"-0.000123"},"metrics_not_attributed":["sample"],"quantities":{"alpha":{"held":"12345.6789","pending":[{"effective_at":"2023-12-31T23:59:59.999-05:30","value":"-0.000123"}]}},"schedule":[{"effective_date":"2024-02-29","id":"scheduled_event_id_94","initiated_by_customer":false,"type":"cancellation"}],"warnings":["sample"]}',
  });
  await client.subscriptions.endGrant("id_or_external_id", "id");
  assert.deepEqual(requests, [
    "POST /api/v2/subscriptions/id_or_external_id/grants/id/end",
  ]);
});

test("subscriptions.retrieve_upcoming_invoice", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"amount_due":-9007199254740993,"applied_credits":9007199254740993,"credit_estimate_shared":true,"credits":[{"amount":9007199254740993,"before_tax":true,"kind":"prepaid","label":"sample"}],"currency":"sample","discount":-9007199254740993,"due_date":"2024-02-29","finalized_on":"1999-12-31","invoice_date":"2024-02-29","invoiced":false,"lines":[{"amount":9007199254740993,"end_date":"1999-12-31","id":"sample","kind":"charge","name":"sample","prorated":false,"start_date":"1999-12-31","tax":9007199254740993,"tax_rate":"-0.000123","taxable_amount":-9007199254740993,"total":-9007199254740993}],"net_terms":-123456789,"period_end":"1999-12-31","period_start":"2024-02-29","plan":{"code":"sample","id":"plan_id_10"},"promotional_credits":9007199254740993,"subscription":{"id":"subscription_id_53"},"subtotal":-9007199254740993,"tax":9007199254740993,"total":-9007199254740993}',
  });
  await client.subscriptions.retrieveUpcomingInvoice("id_or_external_id");
  assert.deepEqual(requests, [
    "GET /api/v2/subscriptions/id_or_external_id/upcoming-invoice",
  ]);
});
