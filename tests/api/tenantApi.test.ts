// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import { parseJson, UpdateTenantSerializer } from "../../src/index.js";
import { mock } from "./mock.js";

test("tenant_api.retrieve", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"available_currencies":["sample"],"currency":"sample","environment":"staging","id":"tenant_id_44","livemode":false,"name":"sample"}',
  });
  await client.tenantApi.retrieve();
  assert.deepEqual(requests, ["GET /api/v2/tenant"]);
});

test("tenant_api.update", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"available_currencies":["sample"],"currency":"sample","environment":"staging","id":"tenant_id_44","livemode":false,"name":"sample"}',
  });
  await client.tenantApi.update(UpdateTenantSerializer.parse(parseJson("{}")));
  assert.deepEqual(requests, ["PATCH /api/v2/tenant"]);
});
