// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  parseJson,
  CreatePlanSerializer,
  UpdatePlanSerializer,
} from "../../src/index.js";
import { mock } from "./mock.js";

test("plans.list", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"data":[{"archived":false,"code":"sample","created_at":"2024-03-15T10:30:45.123+02:00","family":{"code":"sample","id":"product_family_id_60"},"has_draft":true,"id":"plan_id_25","listing":{"hide_price":true,"popular":false,"sales_led":false,"unlisted":true},"name":"sample","status":"archived","type":"standard"}],"has_more":true,"next_cursor":"sample"}',
  });
  await client.plans.list();
  assert.deepEqual(requests, ["GET /api/v2/plans"]);
});

test("plans.create", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":true,"code":"sample","created_at":"2024-03-15T10:30:45.123+02:00","family":{"code":"sample","id":"product_family_id_24"},"has_draft":false,"id":"plan_id_40","listing":{"hide_price":true,"popular":true,"sales_led":false,"unlisted":true},"name":"sample","status":"archived","type":"standard"}',
  });
  await client.plans.create(
    CreatePlanSerializer.parse(parseJson('{"draft":{},"name":"sample"}'))
  );
  assert.deepEqual(requests, ["POST /api/v2/plans"]);
});

test("plans.retrieve", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":true,"code":"sample","created_at":"2024-03-15T10:30:45.123+02:00","family":{"code":"sample","id":"product_family_id_24"},"has_draft":false,"id":"plan_id_40","listing":{"hide_price":true,"popular":true,"sales_led":false,"unlisted":true},"name":"sample","status":"archived","type":"standard"}',
  });
  await client.plans.retrieve("id_or_code");
  assert.deepEqual(requests, ["GET /api/v2/plans/id_or_code"]);
});

test("plans.update", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":true,"code":"sample","created_at":"2024-03-15T10:30:45.123+02:00","family":{"code":"sample","id":"product_family_id_24"},"has_draft":false,"id":"plan_id_40","listing":{"hide_price":true,"popular":true,"sales_led":false,"unlisted":true},"name":"sample","status":"archived","type":"standard"}',
  });
  await client.plans.update("id_or_code", UpdatePlanSerializer.parse(parseJson("{}")));
  assert.deepEqual(requests, ["PATCH /api/v2/plans/id_or_code"]);
});

test("plans.archive", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":true,"code":"sample","created_at":"2024-03-15T10:30:45.123+02:00","family":{"code":"sample","id":"product_family_id_24"},"has_draft":false,"id":"plan_id_40","listing":{"hide_price":true,"popular":true,"sales_led":false,"unlisted":true},"name":"sample","status":"archived","type":"standard"}',
  });
  await client.plans.archive("id_or_code");
  assert.deepEqual(requests, ["POST /api/v2/plans/id_or_code/archive"]);
});

test("plans.unarchive", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":true,"code":"sample","created_at":"2024-03-15T10:30:45.123+02:00","family":{"code":"sample","id":"product_family_id_24"},"has_draft":false,"id":"plan_id_40","listing":{"hide_price":true,"popular":true,"sales_led":false,"unlisted":true},"name":"sample","status":"archived","type":"standard"}',
  });
  await client.plans.unarchive("id_or_code");
  assert.deepEqual(requests, ["POST /api/v2/plans/id_or_code/unarchive"]);
});

test("plans.list_versions", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"data":[{"created_at":"2023-12-31T23:59:59.999-05:30","currency":"sample","number":2147483647,"status":"draft"}],"has_more":true,"next_cursor":"sample"}',
  });
  await client.plans.listVersions("id_or_code");
  assert.deepEqual(requests, ["GET /api/v2/plans/id_or_code/versions"]);
});
