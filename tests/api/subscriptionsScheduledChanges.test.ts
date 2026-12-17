// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import { mock } from "./mock.js";

test("subscriptions.scheduled_changes.list", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"data":[{"effective_date":"1999-12-31","id":"scheduled_event_id_2","initiated_by_customer":true,"type":"amendment"}]}',
  });
  await client.subscriptions.scheduledChanges.list("id_or_external_id");
  assert.deepEqual(requests, [
    "GET /api/v2/subscriptions/id_or_external_id/scheduled-changes",
  ]);
});

test("subscriptions.scheduled_changes.revoke", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"activation":"on_start","billing_day_anchor":-2147483648,"cadence":"semiannual","created_at":"2024-03-15T10:30:45.123+02:00","currency":"sample","currency_provisional":true,"current_period":{"start":"1999-12-31"},"custom_properties":{"alpha":{"key":"value","count":3,"ratio":0.5,"flags":[true,false],"nested":{"ok":true}}},"customer":{"id":"customer_id_12","name":"sample"},"dates":{"start_date":"2024-02-29"},"grants":[{"type":"discount","add_ons":[{"code":"sample","id":"add_on_id_32"}],"applied_at":"2023-12-31T23:59:59.999-05:30","applied_coupon":"applied_coupon_id_64","dates":{"end_date":"2024-02-29","start_date":"1999-12-31"},"discount":{"type":"percentage","percent":"12345.6789"},"id":"offer_grant_id_14","source":{"coupon":{"code":"sample","id":"coupon_id_77"},"offer":{"code":"sample","id":"offer_id_73","name":"sample"},"type":"retention"},"status":"withdrawn","window":{"duration":{"type":"forever"},"from":"start"}}],"id":"subscription_id_23","invoicing":{"auto_finalize":false,"charge_automatically":true,"net_terms":2147483647},"mrr":{"amount":9007199254740993,"currency":"sample"},"plan":{"code":"sample","id":"plan_id_47"},"status":"trial_active","tax_inclusive":true,"updated_at":"2023-12-31T23:59:59.999-05:30","add_ons":[{"add_on":{"code":"sample","id":"add_on_id_41"},"name":"sample","quantity":-123456789}],"charges":[{"product":"sample","origin":"plan"}],"coupons":[{"coupon":{"code":"sample","id":"coupon_id_30"},"redeemed_at":"2023-12-31T23:59:59.999-05:30","status":"withdrawn"}],"entitlement_overrides":[{"created_at":"2024-03-15T10:30:45.123+02:00","effect":"set","feature":"sample","id":"entitlement_id_14","level":"resource_type","owner":{"id":"sample","type":"feature_everyone"},"updated_at":"2023-12-31T23:59:59.999-05:30","value":{"type":"on"}}],"levels":{"alpha":"-0.000123"},"metrics_not_attributed":["sample"],"quantities":{"alpha":{"held":"12345.6789","pending":[{"effective_at":"2023-12-31T23:59:59.999-05:30","value":"-0.000123"}]}},"schedule":[{"effective_date":"2024-02-29","id":"scheduled_event_id_94","initiated_by_customer":false,"type":"cancellation"}],"warnings":["sample"]}',
  });
  await client.subscriptions.scheduledChanges.revoke("id_or_external_id", "id");
  assert.deepEqual(requests, [
    "DELETE /api/v2/subscriptions/id_or_external_id/scheduled-changes/id",
  ]);
});
