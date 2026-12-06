// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  parseJson,
  CreateCouponSerializer,
  UpdateCouponSerializer,
  CheckCouponSerializer,
} from "../../src/index.js";
import { mock } from "./mock.js";

test("coupons.list", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"data":[{"applies_to":{},"archived":false,"code":"sample","created_at":"2024-03-15T10:30:45.123+02:00","disabled":true,"discount":{"type":"percentage","percent":"-0.000123"},"duration":{"type":"forever"},"id":"coupon_id_39","offer":{"code":"sample","id":"offer_id_82","name":"sample"},"redemption_count":-2147483648,"reusable":true,"updated_at":"2024-03-15T10:30:45.123+02:00"}],"has_more":true,"next_cursor":"sample"}',
  });
  await client.coupons.list();
  assert.deepEqual(requests, ["GET /api/v2/coupons"]);
});

test("coupons.create", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"applies_to":{},"archived":true,"code":"sample","created_at":"2024-03-15T10:30:45.123+02:00","disabled":true,"discount":{"type":"percentage","percent":"12345.6789"},"duration":{"type":"forever"},"id":"coupon_id_1","offer":{"code":"sample","id":"offer_id_38","name":"sample"},"redemption_count":-2147483648,"reusable":false,"updated_at":"2023-12-31T23:59:59.999-05:30"}',
  });
  await client.coupons.create(
    CreateCouponSerializer.parse(parseJson('{"code":"sample"}'))
  );
  assert.deepEqual(requests, ["POST /api/v2/coupons"]);
});

test("coupons.retrieve", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"applies_to":{},"archived":true,"code":"sample","created_at":"2024-03-15T10:30:45.123+02:00","disabled":true,"discount":{"type":"percentage","percent":"12345.6789"},"duration":{"type":"forever"},"id":"coupon_id_1","offer":{"code":"sample","id":"offer_id_38","name":"sample"},"redemption_count":-2147483648,"reusable":false,"updated_at":"2023-12-31T23:59:59.999-05:30"}',
  });
  await client.coupons.retrieve("id_or_code");
  assert.deepEqual(requests, ["GET /api/v2/coupons/id_or_code"]);
});

test("coupons.update", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"applies_to":{},"archived":true,"code":"sample","created_at":"2024-03-15T10:30:45.123+02:00","disabled":true,"discount":{"type":"percentage","percent":"12345.6789"},"duration":{"type":"forever"},"id":"coupon_id_1","offer":{"code":"sample","id":"offer_id_38","name":"sample"},"redemption_count":-2147483648,"reusable":false,"updated_at":"2023-12-31T23:59:59.999-05:30"}',
  });
  await client.coupons.update(
    "id_or_code",
    UpdateCouponSerializer.parse(parseJson("{}"))
  );
  assert.deepEqual(requests, ["PATCH /api/v2/coupons/id_or_code"]);
});

test("coupons.archive", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"applies_to":{},"archived":true,"code":"sample","created_at":"2024-03-15T10:30:45.123+02:00","disabled":true,"discount":{"type":"percentage","percent":"12345.6789"},"duration":{"type":"forever"},"id":"coupon_id_1","offer":{"code":"sample","id":"offer_id_38","name":"sample"},"redemption_count":-2147483648,"reusable":false,"updated_at":"2023-12-31T23:59:59.999-05:30"}',
  });
  await client.coupons.archive("id_or_code");
  assert.deepEqual(requests, ["POST /api/v2/coupons/id_or_code/archive"]);
});

test("coupons.check", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"coupon":{"code":"sample","id":"coupon_id_39"},"offer":{"code":"sample","id":"offer_id_5","name":"sample"},"refusal":{"code":"already_applied","message":"sample","reason":"expired"},"valid":true}',
  });
  await client.coupons.check("id_or_code", CheckCouponSerializer.parse(parseJson("{}")));
  assert.deepEqual(requests, ["POST /api/v2/coupons/id_or_code/check"]);
});

test("coupons.disable", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"applies_to":{},"archived":true,"code":"sample","created_at":"2024-03-15T10:30:45.123+02:00","disabled":true,"discount":{"type":"percentage","percent":"12345.6789"},"duration":{"type":"forever"},"id":"coupon_id_1","offer":{"code":"sample","id":"offer_id_38","name":"sample"},"redemption_count":-2147483648,"reusable":false,"updated_at":"2023-12-31T23:59:59.999-05:30"}',
  });
  await client.coupons.disable("id_or_code");
  assert.deepEqual(requests, ["POST /api/v2/coupons/id_or_code/disable"]);
});

test("coupons.enable", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"applies_to":{},"archived":true,"code":"sample","created_at":"2024-03-15T10:30:45.123+02:00","disabled":true,"discount":{"type":"percentage","percent":"12345.6789"},"duration":{"type":"forever"},"id":"coupon_id_1","offer":{"code":"sample","id":"offer_id_38","name":"sample"},"redemption_count":-2147483648,"reusable":false,"updated_at":"2023-12-31T23:59:59.999-05:30"}',
  });
  await client.coupons.enable("id_or_code");
  assert.deepEqual(requests, ["POST /api/v2/coupons/id_or_code/enable"]);
});

test("coupons.unarchive", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"applies_to":{},"archived":true,"code":"sample","created_at":"2024-03-15T10:30:45.123+02:00","disabled":true,"discount":{"type":"percentage","percent":"12345.6789"},"duration":{"type":"forever"},"id":"coupon_id_1","offer":{"code":"sample","id":"offer_id_38","name":"sample"},"redemption_count":-2147483648,"reusable":false,"updated_at":"2023-12-31T23:59:59.999-05:30"}',
  });
  await client.coupons.unarchive("id_or_code");
  assert.deepEqual(requests, ["POST /api/v2/coupons/id_or_code/unarchive"]);
});
