// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  parseJson,
  CreateOfferSerializer,
  UpdateOfferSerializer,
} from "../../src/index.js";
import { mock } from "./mock.js";

test("offers.list", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"data":[{"archived":false,"archived_at":"2023-12-31T23:59:59.999-05:30","catalog":true,"code":"sample","created_at":"2023-12-31T23:59:59.999-05:30","description":"sample","eligibility":{"once_per":"plan"},"grants":[{"type":"discount","add_ons":[{"code":"sample","id":"add_on_id_11"}],"discount":{"type":"percentage","percent":"12345.6789"},"id":"offer_grant_id_95","window":{"duration":{"type":"forever"},"from":"start"}}],"id":"offer_id_47","name":"sample","trial":{"at_end":{"type":"convert"},"days":-2147483648,"entitlements_from":{"code":"sample","id":"plan_id_20"},"missing_payment_method":{"type":"await_payment"},"payment_method":"optional"},"updated_at":"2023-12-31T23:59:59.999-05:30","used_by":{"coupons":[{"code":"sample","id":"coupon_id_90"}],"plans":[{"code":"sample","id":"plan_id_33"}],"subscriptions":9007199254740993}}],"has_more":true,"next_cursor":"sample"}',
  });
  await client.offers.list();
  assert.deepEqual(requests, ["GET /api/v2/offers"]);
});

test("offers.create", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"archived_at":"2024-03-15T10:30:45.123+02:00","catalog":false,"code":"sample","created_at":"2023-12-31T23:59:59.999-05:30","description":"sample","eligibility":{"once_per":"product_family"},"grants":[{"type":"discount","add_ons":[{"code":"sample","id":"add_on_id_62"}],"discount":{"type":"percentage","percent":"12345.6789"},"id":"offer_grant_id_57","window":{"duration":{"type":"forever"},"from":"billing_start"}}],"id":"offer_id_99","name":"sample","trial":{"at_end":{"type":"convert"},"days":123456789,"entitlements_from":{"code":"sample","id":"plan_id_68"},"missing_payment_method":{"type":"await_payment"},"payment_method":"required"},"updated_at":"2024-03-15T10:30:45.123+02:00","used_by":{"coupons":[{"code":"sample","id":"coupon_id_33"}],"plans":[{"code":"sample","id":"plan_id_5"}],"subscriptions":-9007199254740993}}',
  });
  await client.offers.create(CreateOfferSerializer.parse(parseJson('{"name":"sample"}')));
  assert.deepEqual(requests, ["POST /api/v2/offers"]);
});

test("offers.retrieve", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"archived_at":"2024-03-15T10:30:45.123+02:00","catalog":false,"code":"sample","created_at":"2023-12-31T23:59:59.999-05:30","description":"sample","eligibility":{"once_per":"product_family"},"grants":[{"type":"discount","add_ons":[{"code":"sample","id":"add_on_id_62"}],"discount":{"type":"percentage","percent":"12345.6789"},"id":"offer_grant_id_57","window":{"duration":{"type":"forever"},"from":"billing_start"}}],"id":"offer_id_99","name":"sample","trial":{"at_end":{"type":"convert"},"days":123456789,"entitlements_from":{"code":"sample","id":"plan_id_68"},"missing_payment_method":{"type":"await_payment"},"payment_method":"required"},"updated_at":"2024-03-15T10:30:45.123+02:00","used_by":{"coupons":[{"code":"sample","id":"coupon_id_33"}],"plans":[{"code":"sample","id":"plan_id_5"}],"subscriptions":-9007199254740993}}',
  });
  await client.offers.retrieve("id_or_code");
  assert.deepEqual(requests, ["GET /api/v2/offers/id_or_code"]);
});

test("offers.update", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"archived_at":"2024-03-15T10:30:45.123+02:00","catalog":false,"code":"sample","created_at":"2023-12-31T23:59:59.999-05:30","description":"sample","eligibility":{"once_per":"product_family"},"grants":[{"type":"discount","add_ons":[{"code":"sample","id":"add_on_id_62"}],"discount":{"type":"percentage","percent":"12345.6789"},"id":"offer_grant_id_57","window":{"duration":{"type":"forever"},"from":"billing_start"}}],"id":"offer_id_99","name":"sample","trial":{"at_end":{"type":"convert"},"days":123456789,"entitlements_from":{"code":"sample","id":"plan_id_68"},"missing_payment_method":{"type":"await_payment"},"payment_method":"required"},"updated_at":"2024-03-15T10:30:45.123+02:00","used_by":{"coupons":[{"code":"sample","id":"coupon_id_33"}],"plans":[{"code":"sample","id":"plan_id_5"}],"subscriptions":-9007199254740993}}',
  });
  await client.offers.update("id_or_code", UpdateOfferSerializer.parse(parseJson("{}")));
  assert.deepEqual(requests, ["PATCH /api/v2/offers/id_or_code"]);
});

test("offers.archive", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"archived_at":"2024-03-15T10:30:45.123+02:00","catalog":false,"code":"sample","created_at":"2023-12-31T23:59:59.999-05:30","description":"sample","eligibility":{"once_per":"product_family"},"grants":[{"type":"discount","add_ons":[{"code":"sample","id":"add_on_id_62"}],"discount":{"type":"percentage","percent":"12345.6789"},"id":"offer_grant_id_57","window":{"duration":{"type":"forever"},"from":"billing_start"}}],"id":"offer_id_99","name":"sample","trial":{"at_end":{"type":"convert"},"days":123456789,"entitlements_from":{"code":"sample","id":"plan_id_68"},"missing_payment_method":{"type":"await_payment"},"payment_method":"required"},"updated_at":"2024-03-15T10:30:45.123+02:00","used_by":{"coupons":[{"code":"sample","id":"coupon_id_33"}],"plans":[{"code":"sample","id":"plan_id_5"}],"subscriptions":-9007199254740993}}',
  });
  await client.offers.archive("id_or_code");
  assert.deepEqual(requests, ["POST /api/v2/offers/id_or_code/archive"]);
});

test("offers.unarchive", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"archived_at":"2024-03-15T10:30:45.123+02:00","catalog":false,"code":"sample","created_at":"2023-12-31T23:59:59.999-05:30","description":"sample","eligibility":{"once_per":"product_family"},"grants":[{"type":"discount","add_ons":[{"code":"sample","id":"add_on_id_62"}],"discount":{"type":"percentage","percent":"12345.6789"},"id":"offer_grant_id_57","window":{"duration":{"type":"forever"},"from":"billing_start"}}],"id":"offer_id_99","name":"sample","trial":{"at_end":{"type":"convert"},"days":123456789,"entitlements_from":{"code":"sample","id":"plan_id_68"},"missing_payment_method":{"type":"await_payment"},"payment_method":"required"},"updated_at":"2024-03-15T10:30:45.123+02:00","used_by":{"coupons":[{"code":"sample","id":"coupon_id_33"}],"plans":[{"code":"sample","id":"plan_id_5"}],"subscriptions":-9007199254740993}}',
  });
  await client.offers.unarchive("id_or_code");
  assert.deepEqual(requests, ["POST /api/v2/offers/id_or_code/unarchive"]);
});
