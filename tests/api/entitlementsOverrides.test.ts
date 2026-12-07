// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  parseJson,
  CreateEntitlementOverrideSerializer,
  UpdateEntitlementOverrideSerializer,
} from "../../src/index.js";
import { mock } from "./mock.js";

test("entitlements.overrides.list", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"data":[{"created_at":"2023-12-31T23:59:59.999-05:30","effect":"cap_at","feature":"sample","id":"entitlement_id_78","level":"resource_type","owner":{"id":"sample","type":"quote"},"updated_at":"2024-03-15T10:30:45.123+02:00","value":{"type":"on"}}],"has_more":true,"next_cursor":"sample"}',
  });
  await client.entitlements.overrides.list("id_or_external_id");
  assert.deepEqual(requests, [
    "GET /api/v2/customers/id_or_external_id/entitlement-overrides",
  ]);
});

test("entitlements.overrides.create", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"created_at":"2024-03-15T10:30:45.123+02:00","effect":"cap_at","feature":"sample","id":"entitlement_id_13","level":"customer","owner":{"id":"sample","type":"plan"},"updated_at":"2023-12-31T23:59:59.999-05:30","value":{"type":"on"}}',
  });
  await client.entitlements.overrides.create(
    "id_or_external_id",
    CreateEntitlementOverrideSerializer.parse(
      parseJson('{"feature":"sample","value":{"type":"on"}}')
    )
  );
  assert.deepEqual(requests, [
    "POST /api/v2/customers/id_or_external_id/entitlement-overrides",
  ]);
});

test("entitlements.overrides.retrieve", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"created_at":"2024-03-15T10:30:45.123+02:00","effect":"cap_at","feature":"sample","id":"entitlement_id_13","level":"customer","owner":{"id":"sample","type":"plan"},"updated_at":"2023-12-31T23:59:59.999-05:30","value":{"type":"on"}}',
  });
  await client.entitlements.overrides.retrieve("id_or_external_id", "id");
  assert.deepEqual(requests, [
    "GET /api/v2/customers/id_or_external_id/entitlement-overrides/id",
  ]);
});

test("entitlements.overrides.delete", async () => {
  const { client, requests } = mock({
    status: 204,
    contentType: null,
    body: "",
  });
  await client.entitlements.overrides.delete("id_or_external_id", "id");
  assert.deepEqual(requests, [
    "DELETE /api/v2/customers/id_or_external_id/entitlement-overrides/id",
  ]);
});

test("entitlements.overrides.update", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"created_at":"2024-03-15T10:30:45.123+02:00","effect":"cap_at","feature":"sample","id":"entitlement_id_13","level":"customer","owner":{"id":"sample","type":"plan"},"updated_at":"2023-12-31T23:59:59.999-05:30","value":{"type":"on"}}',
  });
  await client.entitlements.overrides.update(
    "id_or_external_id",
    "id",
    UpdateEntitlementOverrideSerializer.parse(parseJson("{}"))
  );
  assert.deepEqual(requests, [
    "PATCH /api/v2/customers/id_or_external_id/entitlement-overrides/id",
  ]);
});
