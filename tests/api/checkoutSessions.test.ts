// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import { parseJson, CreateCheckoutSessionSerializer } from "../../src/index.js";
import { mock } from "./mock.js";

test("checkout_sessions.list", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"data":[{"add_ons":[{"add_on":{"code":"sample","id":"add_on_id_61"},"quantity":-123456789}],"coupons":[{"code":"sample","id":"coupon_id_60"}],"created_at":"2024-03-15T10:30:45.123+02:00","customer":{"id":"customer_id_67","name":"sample"},"id":"checkout_session_id_39","invoicing":{"auto_finalize":false,"charge_automatically":false},"plan":{"code":"sample","id":"plan_id_69"},"status":"awaiting_payment","type":"subscription_activation"}],"has_more":true,"next_cursor":"sample"}',
  });
  await client.checkoutSessions.list();
  assert.deepEqual(requests, ["GET /api/v2/checkout-sessions"]);
});

test("checkout_sessions.create", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"add_ons":[{"add_on":{"code":"sample","id":"add_on_id_53"},"quantity":-2147483648}],"coupons":[{"code":"sample","id":"coupon_id_24"}],"created_at":"2023-12-31T23:59:59.999-05:30","customer":{"id":"customer_id_50","name":"sample"},"id":"checkout_session_id_1","invoicing":{"auto_finalize":false,"charge_automatically":true},"plan":{"code":"sample","id":"plan_id_32"},"status":"completed","type":"plan_change"}',
  });
  await client.checkoutSessions.create(
    CreateCheckoutSessionSerializer.parse(
      parseJson('{"customer":"sample","plan":"sample"}')
    )
  );
  assert.deepEqual(requests, ["POST /api/v2/checkout-sessions"]);
});

test("checkout_sessions.retrieve", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"add_ons":[{"add_on":{"code":"sample","id":"add_on_id_53"},"quantity":-2147483648}],"coupons":[{"code":"sample","id":"coupon_id_24"}],"created_at":"2023-12-31T23:59:59.999-05:30","customer":{"id":"customer_id_50","name":"sample"},"id":"checkout_session_id_1","invoicing":{"auto_finalize":false,"charge_automatically":true},"plan":{"code":"sample","id":"plan_id_32"},"status":"completed","type":"plan_change"}',
  });
  await client.checkoutSessions.retrieve("id");
  assert.deepEqual(requests, ["GET /api/v2/checkout-sessions/id"]);
});

test("checkout_sessions.cancel", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"add_ons":[{"add_on":{"code":"sample","id":"add_on_id_53"},"quantity":-2147483648}],"coupons":[{"code":"sample","id":"coupon_id_24"}],"created_at":"2023-12-31T23:59:59.999-05:30","customer":{"id":"customer_id_50","name":"sample"},"id":"checkout_session_id_1","invoicing":{"auto_finalize":false,"charge_automatically":true},"plan":{"code":"sample","id":"plan_id_32"},"status":"completed","type":"plan_change"}',
  });
  await client.checkoutSessions.cancel("id");
  assert.deepEqual(requests, ["POST /api/v2/checkout-sessions/id/cancel"]);
});

test("checkout_sessions.complete", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"add_ons":[{"add_on":{"code":"sample","id":"add_on_id_53"},"quantity":-2147483648}],"coupons":[{"code":"sample","id":"coupon_id_24"}],"created_at":"2023-12-31T23:59:59.999-05:30","customer":{"id":"customer_id_50","name":"sample"},"id":"checkout_session_id_1","invoicing":{"auto_finalize":false,"charge_automatically":true},"plan":{"code":"sample","id":"plan_id_32"},"status":"completed","type":"plan_change"}',
  });
  await client.checkoutSessions.complete("id");
  assert.deepEqual(requests, ["POST /api/v2/checkout-sessions/id/complete"]);
});
