// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import { parseJson, ReportMilestoneSerializer } from "../../src/index.js";
import { mock } from "./mock.js";

test("adoption.list_accounts", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"data":[{"created_at":"sample","customer":"customer_id_67","days_stuck":123456789,"motion":"sample","mrr":{"amount":9007199254740993,"currency":"sample"},"name":"sample","status":"sample","unpaid":{"amount":-9007199254740993,"currency":"sample"}}],"has_more":true,"next_cursor":"sample"}',
  });
  await client.adoption.listAccounts();
  assert.deepEqual(requests, ["GET /api/v2/adoption/accounts"]);
});

test("adoption.retrieve", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"activated_step":"sample","definition_version":123456789,"milestones":[{"applicable":false,"code":"sample","kind":"sample","name":"sample","outside_definition":true,"required":true}]}',
  });
  await client.adoption.retrieve("id_or_external_id");
  assert.deepEqual(requests, ["GET /api/v2/customers/id_or_external_id/adoption"]);
});

test("adoption.report_milestone", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"code":"sample","created":true,"reached_at":"2023-12-31T23:59:59.999-05:30"}',
  });
  await client.adoption.reportMilestone(
    "id_or_external_id",
    ReportMilestoneSerializer.parse(parseJson('{"code":"sample"}'))
  );
  assert.deepEqual(requests, ["POST /api/v2/customers/id_or_external_id/milestones"]);
});

test("adoption.delete_milestone", async () => {
  const { client, requests } = mock({
    status: 204,
    contentType: null,
    body: "",
  });
  await client.adoption.deleteMilestone("id_or_external_id", "code");
  assert.deepEqual(requests, [
    "DELETE /api/v2/customers/id_or_external_id/milestones/code",
  ]);
});
