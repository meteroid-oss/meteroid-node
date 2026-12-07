// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  parseJson,
  CreateRetentionOfferSerializer,
  UpdateRetentionOfferSerializer,
} from "../../src/index.js";
import { mock } from "./mock.js";

test("cancellation_flow.retention_offers.list", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"data":[{"archived":false,"archived_at":"2023-12-31T23:59:59.999-05:30","coupon":{"code":"sample","id":"coupon_id_41"},"created_at":"2024-03-15T10:30:45.123+02:00","description":"sample","id":"retention_offer_id_0","kind":"contact","offer":{"code":"sample","id":"offer_id_67","name":"sample"},"plan":{"code":"sample","id":"plan_id_12"},"title":"sample","unavailable":false,"updated_at":"2023-12-31T23:59:59.999-05:30"}]}',
  });
  await client.cancellationFlow.retentionOffers.list();
  assert.deepEqual(requests, ["GET /api/v2/retention-offers"]);
});

test("cancellation_flow.retention_offers.create", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"archived_at":"2024-03-15T10:30:45.123+02:00","coupon":{"code":"sample","id":"coupon_id_19"},"created_at":"2024-03-15T10:30:45.123+02:00","description":"sample","id":"retention_offer_id_90","kind":"plan_change","offer":{"code":"sample","id":"offer_id_50","name":"sample"},"plan":{"code":"sample","id":"plan_id_5"},"title":"sample","unavailable":false,"updated_at":"2024-03-15T10:30:45.123+02:00"}',
  });
  await client.cancellationFlow.retentionOffers.create(
    CreateRetentionOfferSerializer.parse(
      parseJson('{"kind":"catalog_offer","title":"sample"}')
    )
  );
  assert.deepEqual(requests, ["POST /api/v2/retention-offers"]);
});

test("cancellation_flow.retention_offers.retrieve", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"archived_at":"2024-03-15T10:30:45.123+02:00","coupon":{"code":"sample","id":"coupon_id_19"},"created_at":"2024-03-15T10:30:45.123+02:00","description":"sample","id":"retention_offer_id_90","kind":"plan_change","offer":{"code":"sample","id":"offer_id_50","name":"sample"},"plan":{"code":"sample","id":"plan_id_5"},"title":"sample","unavailable":false,"updated_at":"2024-03-15T10:30:45.123+02:00"}',
  });
  await client.cancellationFlow.retentionOffers.retrieve("id");
  assert.deepEqual(requests, ["GET /api/v2/retention-offers/id"]);
});

test("cancellation_flow.retention_offers.update", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"archived_at":"2024-03-15T10:30:45.123+02:00","coupon":{"code":"sample","id":"coupon_id_19"},"created_at":"2024-03-15T10:30:45.123+02:00","description":"sample","id":"retention_offer_id_90","kind":"plan_change","offer":{"code":"sample","id":"offer_id_50","name":"sample"},"plan":{"code":"sample","id":"plan_id_5"},"title":"sample","unavailable":false,"updated_at":"2024-03-15T10:30:45.123+02:00"}',
  });
  await client.cancellationFlow.retentionOffers.update(
    "id",
    UpdateRetentionOfferSerializer.parse(parseJson("{}"))
  );
  assert.deepEqual(requests, ["PATCH /api/v2/retention-offers/id"]);
});

test("cancellation_flow.retention_offers.archive", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"archived_at":"2024-03-15T10:30:45.123+02:00","coupon":{"code":"sample","id":"coupon_id_19"},"created_at":"2024-03-15T10:30:45.123+02:00","description":"sample","id":"retention_offer_id_90","kind":"plan_change","offer":{"code":"sample","id":"offer_id_50","name":"sample"},"plan":{"code":"sample","id":"plan_id_5"},"title":"sample","unavailable":false,"updated_at":"2024-03-15T10:30:45.123+02:00"}',
  });
  await client.cancellationFlow.retentionOffers.archive("id");
  assert.deepEqual(requests, ["POST /api/v2/retention-offers/id/archive"]);
});
