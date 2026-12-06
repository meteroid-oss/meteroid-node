// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import { mock } from "./mock.js";

test("me.retrieve", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"instance":{"edition":"oss"},"key":{"created_at":"2023-12-31T23:59:59.999-05:30","id":"api_token_id_5","kind":"secret_key","name":"sample"},"organization":{"id":"organization_id_56","name":"sample"},"tenant":{"currency":"sample","environment":"development","id":"tenant_id_30","livemode":true,"name":"sample"}}',
  });
  await client.me.retrieve();
  assert.deepEqual(requests, ["GET /api/v2/me"]);
});
