// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  parseJson,
  CreateRetentionReasonSerializer,
  ReorderRetentionReasonsSerializer,
  UpdateRetentionReasonSerializer,
} from "../../src/index.js";
import { mock } from "./mock.js";

test("cancellation_flow.retention_reasons.list", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"data":[{"archived":false,"archived_at":"2023-12-31T23:59:59.999-05:30","created_at":"2024-03-15T10:30:45.123+02:00","id":"retention_reason_id_90","label":"sample","offer":"retention_offer_id_0","position":2147483647,"updated_at":"2023-12-31T23:59:59.999-05:30"}]}',
  });
  await client.cancellationFlow.retentionReasons.list();
  assert.deepEqual(requests, ["GET /api/v2/retention-reasons"]);
});

test("cancellation_flow.retention_reasons.create", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"archived_at":"2024-03-15T10:30:45.123+02:00","created_at":"2023-12-31T23:59:59.999-05:30","id":"retention_reason_id_44","label":"sample","offer":"retention_offer_id_90","position":-123456789,"updated_at":"2024-03-15T10:30:45.123+02:00"}',
  });
  await client.cancellationFlow.retentionReasons.create(
    CreateRetentionReasonSerializer.parse(parseJson('{"label":"sample"}'))
  );
  assert.deepEqual(requests, ["POST /api/v2/retention-reasons"]);
});

test("cancellation_flow.retention_reasons.reorder", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"data":[{"archived":false,"archived_at":"2023-12-31T23:59:59.999-05:30","created_at":"2024-03-15T10:30:45.123+02:00","id":"retention_reason_id_90","label":"sample","offer":"retention_offer_id_0","position":2147483647,"updated_at":"2023-12-31T23:59:59.999-05:30"}]}',
  });
  await client.cancellationFlow.retentionReasons.reorder(
    ReorderRetentionReasonsSerializer.parse(parseJson('{"ids":["sample"]}'))
  );
  assert.deepEqual(requests, ["POST /api/v2/retention-reasons/reorder"]);
});

test("cancellation_flow.retention_reasons.retrieve", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"archived_at":"2024-03-15T10:30:45.123+02:00","created_at":"2023-12-31T23:59:59.999-05:30","id":"retention_reason_id_44","label":"sample","offer":"retention_offer_id_90","position":-123456789,"updated_at":"2024-03-15T10:30:45.123+02:00"}',
  });
  await client.cancellationFlow.retentionReasons.retrieve("id");
  assert.deepEqual(requests, ["GET /api/v2/retention-reasons/id"]);
});

test("cancellation_flow.retention_reasons.update", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"archived_at":"2024-03-15T10:30:45.123+02:00","created_at":"2023-12-31T23:59:59.999-05:30","id":"retention_reason_id_44","label":"sample","offer":"retention_offer_id_90","position":-123456789,"updated_at":"2024-03-15T10:30:45.123+02:00"}',
  });
  await client.cancellationFlow.retentionReasons.update(
    "id",
    UpdateRetentionReasonSerializer.parse(parseJson("{}"))
  );
  assert.deepEqual(requests, ["PATCH /api/v2/retention-reasons/id"]);
});

test("cancellation_flow.retention_reasons.archive", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"archived_at":"2024-03-15T10:30:45.123+02:00","created_at":"2023-12-31T23:59:59.999-05:30","id":"retention_reason_id_44","label":"sample","offer":"retention_offer_id_90","position":-123456789,"updated_at":"2024-03-15T10:30:45.123+02:00"}',
  });
  await client.cancellationFlow.retentionReasons.archive("id");
  assert.deepEqual(requests, ["POST /api/v2/retention-reasons/id/archive"]);
});
