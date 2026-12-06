// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import { parseJson, CheckEntitlementSerializer } from "../../src/index.js";
import { mock } from "./mock.js";

test("entitlements.list_for_customer", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"attributes_ignored":["sample"],"entitlements":[{"custom_properties":{"alpha":{"key":"value","count":3,"ratio":0.5,"flags":[true,false],"nested":{"ok":true}}},"feature":{"code":"sample","id":"feature_id_84"},"included_by":"customer","levels":[{"level":"resource_type","primary":true}],"name":"sample","type":"value"}],"etag":"sample","warnings":["sample"]}',
  });
  await client.entitlements.listForCustomer("id_or_external_id");
  assert.deepEqual(requests, ["GET /api/v2/customers/id_or_external_id/entitlements"]);
});

test("entitlements.check", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"allowed":false,"as_of":"2024-03-15T10:30:45.123+02:00","attributes_ignored":["sample"],"feature":{"code":"sample","id":"feature_id_95"},"in_overage":true,"levels":[{"allowed":true,"in_overage":true,"level":"customer","near_limit":false,"primary":false}],"near_limit":false,"usage_source":"live","warnings":["sample"]}',
  });
  await client.entitlements.check(
    "id_or_external_id",
    CheckEntitlementSerializer.parse(parseJson('{"feature":"sample"}'))
  );
  assert.deepEqual(requests, [
    "POST /api/v2/customers/id_or_external_id/entitlements/check",
  ]);
});

test("entitlements.retrieve_for_customer", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"custom_properties":{"alpha":{"key":"value","count":3,"ratio":0.5,"flags":[true,false],"nested":{"ok":true}}},"feature":{"code":"sample","id":"feature_id_41"},"included_by":"customer","levels":[{"level":"customer","primary":true}],"name":"sample","type":"limit","warnings":["sample"]}',
  });
  await client.entitlements.retrieveForCustomer("id_or_external_id", "feature");
  assert.deepEqual(requests, [
    "GET /api/v2/customers/id_or_external_id/entitlements/feature",
  ]);
});

test("entitlements.check_by_query", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"allowed":false,"as_of":"2024-03-15T10:30:45.123+02:00","attributes_ignored":["sample"],"feature":{"code":"sample","id":"feature_id_95"},"in_overage":true,"levels":[{"allowed":true,"in_overage":true,"level":"customer","near_limit":false,"primary":false}],"near_limit":false,"usage_source":"live","warnings":["sample"]}',
  });
  await client.entitlements.checkByQuery("id_or_external_id", "feature");
  assert.deepEqual(requests, [
    "GET /api/v2/customers/id_or_external_id/entitlements/feature/check",
  ]);
});

test("entitlements.retrieve", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"created_at":"2024-03-15T10:30:45.123+02:00","effect":"cap_at","feature":"sample","id":"entitlement_id_13","level":"customer","owner":{"id":"sample","type":"plan"},"updated_at":"2023-12-31T23:59:59.999-05:30","value":{"type":"on"}}',
  });
  await client.entitlements.retrieve("id");
  assert.deepEqual(requests, ["GET /api/v2/entitlements/id"]);
});

test("entitlements.list_history", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"data":[{"created_at":"2023-12-31T23:59:59.999-05:30","effect":"cap_at","feature":"sample","id":"entitlement_id_78","level":"resource_type","owner":{"id":"sample","type":"quote"},"updated_at":"2024-03-15T10:30:45.123+02:00","value":{"type":"on"}}],"has_more":true,"next_cursor":"sample"}',
  });
  await client.entitlements.listHistory("id");
  assert.deepEqual(requests, ["GET /api/v2/entitlements/id/history"]);
});

test("entitlements.list_for_subscription", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"data":[{"feature":{"code":"sample","id":"feature_id_41"},"level":"customer","name":"sample","type":"limit"}]}',
  });
  await client.entitlements.listForSubscription("id_or_external_id");
  assert.deepEqual(requests, [
    "GET /api/v2/subscriptions/id_or_external_id/entitlements",
  ]);
});

test("entitlements.retrieve_for_subscription", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"data":[{"feature":{"code":"sample","id":"feature_id_41"},"level":"customer","name":"sample","type":"limit"}]}',
  });
  await client.entitlements.retrieveForSubscription("id_or_external_id", "feature");
  assert.deepEqual(requests, [
    "GET /api/v2/subscriptions/id_or_external_id/entitlements/feature",
  ]);
});
