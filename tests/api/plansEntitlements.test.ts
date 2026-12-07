// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  parseJson,
  CreatePlanEntitlementSerializer,
  UpdatePlanEntitlementSerializer,
} from "../../src/index.js";
import { mock } from "./mock.js";

test("plans.entitlements.list", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"data":[{"created_at":"2023-12-31T23:59:59.999-05:30","effect":"cap_at","feature":"sample","id":"entitlement_id_78","level":"resource_type","owner":{"id":"sample","type":"quote"},"updated_at":"2024-03-15T10:30:45.123+02:00","value":{"type":"on"}}],"has_more":true,"next_cursor":"sample"}',
  });
  await client.plans.entitlements.list("id_or_code");
  assert.deepEqual(requests, ["GET /api/v2/plans/id_or_code/entitlements"]);
});

test("plans.entitlements.create", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"created_at":"2024-03-15T10:30:45.123+02:00","effect":"cap_at","feature":"sample","id":"entitlement_id_13","level":"customer","owner":{"id":"sample","type":"plan"},"updated_at":"2023-12-31T23:59:59.999-05:30","value":{"type":"on"}}',
  });
  await client.plans.entitlements.create(
    "id_or_code",
    CreatePlanEntitlementSerializer.parse(
      parseJson('{"feature":"sample","value":{"type":"on"}}')
    )
  );
  assert.deepEqual(requests, ["POST /api/v2/plans/id_or_code/entitlements"]);
});

test("plans.entitlements.retrieve", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"created_at":"2024-03-15T10:30:45.123+02:00","effect":"cap_at","feature":"sample","id":"entitlement_id_13","level":"customer","owner":{"id":"sample","type":"plan"},"updated_at":"2023-12-31T23:59:59.999-05:30","value":{"type":"on"}}',
  });
  await client.plans.entitlements.retrieve("id_or_code", "id");
  assert.deepEqual(requests, ["GET /api/v2/plans/id_or_code/entitlements/id"]);
});

test("plans.entitlements.delete", async () => {
  const { client, requests } = mock({
    status: 204,
    contentType: null,
    body: "",
  });
  await client.plans.entitlements.delete("id_or_code", "id");
  assert.deepEqual(requests, ["DELETE /api/v2/plans/id_or_code/entitlements/id"]);
});

test("plans.entitlements.update", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"created_at":"2024-03-15T10:30:45.123+02:00","effect":"cap_at","feature":"sample","id":"entitlement_id_13","level":"customer","owner":{"id":"sample","type":"plan"},"updated_at":"2023-12-31T23:59:59.999-05:30","value":{"type":"on"}}',
  });
  await client.plans.entitlements.update(
    "id_or_code",
    "id",
    UpdatePlanEntitlementSerializer.parse(parseJson("{}"))
  );
  assert.deepEqual(requests, ["PATCH /api/v2/plans/id_or_code/entitlements/id"]);
});
