// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import { parseJson, EndTermEarlyInputSerializer } from "../../src/index.js";
import { mock } from "./mock.js";

test("subscriptions.end_term_early.create", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"credit_notes":[{"id":"credit_note_id_56","number":"sample"}],"effective_date":"2024-02-29","invoices":[{"id":"invoice_id_78","number":"sample"}],"status":"scheduled"}',
  });
  await client.subscriptions.endTermEarly.create(
    "id_or_external_id",
    EndTermEarlyInputSerializer.parse(parseJson('{"reason":"sample"}'))
  );
  assert.deepEqual(requests, [
    "POST /api/v2/subscriptions/id_or_external_id/end-term-early",
  ]);
});

test("subscriptions.end_term_early.preview", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"direction":"downgrade","documents":[{"currency":"sample","lines":[{"amount":9007199254740993,"end_date":"1999-12-31","id":"sample","kind":"credit","name":"sample","prorated":true,"start_date":"2024-02-29","tax":9007199254740993,"tax_rate":"12345.6789","taxable_amount":9007199254740993,"total":9007199254740993}],"total":9007199254740993,"type":"invoice"}],"effective_date":"2024-02-29","incomplete":false,"subscription_after":{"activation":"on_start","billing_day_anchor":2147483647,"cadence":"quarterly","created_at":"2024-03-15T10:30:45.123+02:00","currency":"sample","currency_provisional":true,"current_period":{"start":"1999-12-31"},"custom_properties":{"alpha":{"key":"value","count":3,"ratio":0.5,"flags":[true,false],"nested":{"ok":true}}},"customer":{"id":"customer_id_16","name":"sample"},"dates":{"start_date":"1999-12-31"},"grants":[{"type":"discount","add_ons":[{"code":"sample","id":"add_on_id_47"}],"applied_at":"2023-12-31T23:59:59.999-05:30","applied_coupon":"applied_coupon_id_91","dates":{"end_date":null,"start_date":"1999-12-31"},"discount":{"type":"percentage","percent":"12345.6789"},"id":"offer_grant_id_67","source":{"coupon":null,"offer":{"code":"sample","id":"offer_id_67","name":"sample"},"type":"quote"},"status":"ended","window":{"duration":{"type":"forever"},"from":"billing_start"}}],"id":"subscription_id_53","invoicing":{"auto_finalize":true,"charge_automatically":false,"net_terms":-2147483648},"mrr":{"amount":-9007199254740993,"currency":"sample"},"plan":{"code":"sample","id":"plan_id_61"},"status":"pending_activation","tax_inclusive":true,"updated_at":"2023-12-31T23:59:59.999-05:30","add_ons":[{"add_on":{"code":"sample","id":"add_on_id_24"},"name":"sample","quantity":123456789}],"charges":[{"product":"sample","origin":"amendment"}],"coupons":[{"coupon":{"code":"sample","id":"coupon_id_90"},"redeemed_at":"2024-03-15T10:30:45.123+02:00","status":"ended"}],"entitlement_overrides":[{"created_at":"2024-03-15T10:30:45.123+02:00","effect":"cap_at","feature":"sample","id":"entitlement_id_21","level":"customer","owner":{"id":"sample","type":"customer"},"updated_at":"2023-12-31T23:59:59.999-05:30","value":{"type":"on"}}],"levels":{"alpha":"12345.6789"},"metrics_not_attributed":["sample"],"quantities":{"alpha":{"held":"-0.000123","pending":[{"effective_at":"2023-12-31T23:59:59.999-05:30","value":"12345.6789"}]}},"schedule":[{"effective_date":"2024-02-29","id":"scheduled_event_id_1","initiated_by_customer":false,"type":"plan_change"}],"warnings":["sample"]},"when":"date"}',
  });
  await client.subscriptions.endTermEarly.preview(
    "id_or_external_id",
    EndTermEarlyInputSerializer.parse(parseJson('{"reason":"sample"}'))
  );
  assert.deepEqual(requests, [
    "POST /api/v2/subscriptions/id_or_external_id/end-term-early/preview",
  ]);
});
