// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  parseJson,
  CreateSpendLimitSerializer,
  UpdateSpendLimitSerializer,
} from "../../src/index.js";
import { mock } from "./mock.js";

test("spend_limits.list", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"data":[{"action":"stop","amount":-9007199254740993,"archived":true,"archived_at":"2024-03-15T10:30:45.123+02:00","created_at":"2024-03-15T10:30:45.123+02:00","currency":"sample","id":"spend_limit_id_25","notify_customer":false,"set_by":"customer","status":"reached","threshold_percents":["sample"],"updated_at":"2023-12-31T23:59:59.999-05:30","version":2147483647}],"has_more":true,"next_cursor":"sample"}',
  });
  await client.spendLimits.list("id_or_external_id");
  assert.deepEqual(requests, ["GET /api/v2/customers/id_or_external_id/spend-limits"]);
});

test("spend_limits.create", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"action":"stop","amount":9007199254740993,"archived":false,"archived_at":"2024-03-15T10:30:45.123+02:00","created_at":"2024-03-15T10:30:45.123+02:00","currency":"sample","id":"spend_limit_id_40","notify_customer":false,"set_by":"customer","status":"reached","threshold_percents":["sample"],"updated_at":"2023-12-31T23:59:59.999-05:30","version":-2147483648}',
  });
  await client.spendLimits.create(
    "id_or_external_id",
    CreateSpendLimitSerializer.parse(
      parseJson('{"amount":9007199254740993,"currency":"sample"}')
    )
  );
  assert.deepEqual(requests, ["POST /api/v2/customers/id_or_external_id/spend-limits"]);
});

test("spend_limits.retrieve", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"action":"stop","amount":9007199254740993,"archived":false,"archived_at":"2024-03-15T10:30:45.123+02:00","created_at":"2024-03-15T10:30:45.123+02:00","currency":"sample","id":"spend_limit_id_40","notify_customer":false,"set_by":"customer","status":"reached","threshold_percents":["sample"],"updated_at":"2023-12-31T23:59:59.999-05:30","version":-2147483648}',
  });
  await client.spendLimits.retrieve("id_or_external_id", "id");
  assert.deepEqual(requests, ["GET /api/v2/customers/id_or_external_id/spend-limits/id"]);
});

test("spend_limits.update", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"action":"stop","amount":9007199254740993,"archived":false,"archived_at":"2024-03-15T10:30:45.123+02:00","created_at":"2024-03-15T10:30:45.123+02:00","currency":"sample","id":"spend_limit_id_40","notify_customer":false,"set_by":"customer","status":"reached","threshold_percents":["sample"],"updated_at":"2023-12-31T23:59:59.999-05:30","version":-2147483648}',
  });
  await client.spendLimits.update(
    "id_or_external_id",
    "id",
    UpdateSpendLimitSerializer.parse(parseJson("{}"))
  );
  assert.deepEqual(requests, [
    "PATCH /api/v2/customers/id_or_external_id/spend-limits/id",
  ]);
});

test("spend_limits.archive", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"action":"stop","amount":9007199254740993,"archived":false,"archived_at":"2024-03-15T10:30:45.123+02:00","created_at":"2024-03-15T10:30:45.123+02:00","currency":"sample","id":"spend_limit_id_40","notify_customer":false,"set_by":"customer","status":"reached","threshold_percents":["sample"],"updated_at":"2023-12-31T23:59:59.999-05:30","version":-2147483648}',
  });
  await client.spendLimits.archive("id_or_external_id", "id");
  assert.deepEqual(requests, [
    "POST /api/v2/customers/id_or_external_id/spend-limits/id/archive",
  ]);
});

test("spend_limits.unarchive", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"action":"stop","amount":9007199254740993,"archived":false,"archived_at":"2024-03-15T10:30:45.123+02:00","created_at":"2024-03-15T10:30:45.123+02:00","currency":"sample","id":"spend_limit_id_40","notify_customer":false,"set_by":"customer","status":"reached","threshold_percents":["sample"],"updated_at":"2023-12-31T23:59:59.999-05:30","version":-2147483648}',
  });
  await client.spendLimits.unarchive("id_or_external_id", "id");
  assert.deepEqual(requests, [
    "POST /api/v2/customers/id_or_external_id/spend-limits/id/unarchive",
  ]);
});
