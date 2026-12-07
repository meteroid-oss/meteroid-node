// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  parseJson,
  CreateManagedQuantitySerializer,
  UpdateManagedQuantitySerializer,
} from "../../src/index.js";
import { mock } from "./mock.js";

test("managed_quantities.list", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"data":[{"archived":false,"code":"sample","created_at":"2024-03-15T10:30:45.123+02:00","id":"managed_quantity_id_90","name":"sample","on_decrease":"at_period_end","on_increase":"immediately"}],"has_more":true,"next_cursor":"sample"}',
  });
  await client.managedQuantities.list();
  assert.deepEqual(requests, ["GET /api/v2/managed-quantities"]);
});

test("managed_quantities.create", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"code":"sample","created_at":"2023-12-31T23:59:59.999-05:30","id":"managed_quantity_id_44","name":"sample","on_decrease":"at_period_end","on_increase":"next_period"}',
  });
  await client.managedQuantities.create(
    CreateManagedQuantitySerializer.parse(parseJson('{"code":"sample","name":"sample"}'))
  );
  assert.deepEqual(requests, ["POST /api/v2/managed-quantities"]);
});

test("managed_quantities.retrieve", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"code":"sample","created_at":"2023-12-31T23:59:59.999-05:30","id":"managed_quantity_id_44","name":"sample","on_decrease":"at_period_end","on_increase":"next_period"}',
  });
  await client.managedQuantities.retrieve("id_or_code");
  assert.deepEqual(requests, ["GET /api/v2/managed-quantities/id_or_code"]);
});

test("managed_quantities.update", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"code":"sample","created_at":"2023-12-31T23:59:59.999-05:30","id":"managed_quantity_id_44","name":"sample","on_decrease":"at_period_end","on_increase":"next_period"}',
  });
  await client.managedQuantities.update(
    "id_or_code",
    UpdateManagedQuantitySerializer.parse(parseJson("{}"))
  );
  assert.deepEqual(requests, ["PATCH /api/v2/managed-quantities/id_or_code"]);
});

test("managed_quantities.archive", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"code":"sample","created_at":"2023-12-31T23:59:59.999-05:30","id":"managed_quantity_id_44","name":"sample","on_decrease":"at_period_end","on_increase":"next_period"}',
  });
  await client.managedQuantities.archive("id_or_code");
  assert.deepEqual(requests, ["POST /api/v2/managed-quantities/id_or_code/archive"]);
});

test("managed_quantities.unarchive", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"code":"sample","created_at":"2023-12-31T23:59:59.999-05:30","id":"managed_quantity_id_44","name":"sample","on_decrease":"at_period_end","on_increase":"next_period"}',
  });
  await client.managedQuantities.unarchive("id_or_code");
  assert.deepEqual(requests, ["POST /api/v2/managed-quantities/id_or_code/unarchive"]);
});
