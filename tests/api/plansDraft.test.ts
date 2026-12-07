// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  parseJson,
  PlanDraftSerializer,
  PlanPhasesInputSerializer,
  QuoteTermSerializer,
} from "../../src/index.js";
import { mock } from "./mock.js";

test("plans.draft.update", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":true,"code":"sample","created_at":"2024-03-15T10:30:45.123+02:00","family":{"code":"sample","id":"product_family_id_24"},"has_draft":false,"id":"plan_id_40","listing":{"hide_price":true,"popular":true,"sales_led":false,"unlisted":true},"name":"sample","status":"archived","type":"standard"}',
  });
  await client.plans.draft.update(
    "id_or_code",
    PlanDraftSerializer.parse(parseJson("{}"))
  );
  assert.deepEqual(requests, ["PUT /api/v2/plans/id_or_code/draft"]);
});

test("plans.draft.delete", async () => {
  const { client, requests } = mock({
    status: 204,
    contentType: null,
    body: "",
  });
  await client.plans.draft.delete("id_or_code");
  assert.deepEqual(requests, ["DELETE /api/v2/plans/id_or_code/draft"]);
});

test("plans.draft.update_phases", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":true,"code":"sample","created_at":"2024-03-15T10:30:45.123+02:00","family":{"code":"sample","id":"product_family_id_24"},"has_draft":false,"id":"plan_id_40","listing":{"hide_price":true,"popular":true,"sales_led":false,"unlisted":true},"name":"sample","status":"archived","type":"standard"}',
  });
  await client.plans.draft.updatePhases(
    "id_or_code",
    PlanPhasesInputSerializer.parse(parseJson('{"phases":[{"offset_months":123456789}]}'))
  );
  assert.deepEqual(requests, ["PUT /api/v2/plans/id_or_code/draft/phases"]);
});

test("plans.draft.publish", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":true,"code":"sample","created_at":"2024-03-15T10:30:45.123+02:00","family":{"code":"sample","id":"product_family_id_24"},"has_draft":false,"id":"plan_id_40","listing":{"hide_price":true,"popular":true,"sales_led":false,"unlisted":true},"name":"sample","status":"archived","type":"standard"}',
  });
  await client.plans.draft.publish("id_or_code");
  assert.deepEqual(requests, ["POST /api/v2/plans/id_or_code/draft/publish"]);
});

test("plans.draft.update_term", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":true,"code":"sample","created_at":"2024-03-15T10:30:45.123+02:00","family":{"code":"sample","id":"product_family_id_24"},"has_draft":false,"id":"plan_id_40","listing":{"hide_price":true,"popular":true,"sales_led":false,"unlisted":true},"name":"sample","status":"archived","type":"standard"}',
  });
  await client.plans.draft.updateTerm(
    "id_or_code",
    QuoteTermSerializer.parse(parseJson('{"term_months":-2147483648}'))
  );
  assert.deepEqual(requests, ["PUT /api/v2/plans/id_or_code/draft/term"]);
});

test("plans.draft.delete_term", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":true,"code":"sample","created_at":"2024-03-15T10:30:45.123+02:00","family":{"code":"sample","id":"product_family_id_24"},"has_draft":false,"id":"plan_id_40","listing":{"hide_price":true,"popular":true,"sales_led":false,"unlisted":true},"name":"sample","status":"archived","type":"standard"}',
  });
  await client.plans.draft.deleteTerm("id_or_code");
  assert.deepEqual(requests, ["DELETE /api/v2/plans/id_or_code/draft/term"]);
});
