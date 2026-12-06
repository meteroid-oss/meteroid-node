// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import { mock } from "./mock.js";

test("webhooks.deliveries.retrieve", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"attempts":-2147483648,"created_at":"2023-12-31T23:59:59.999-05:30","endpoint":"webhook_endpoint_id_44","event":"event_id_47","event_type":"sample","id":"webhook_delivery_id_13","manual":true,"status":"in_flight"}',
  });
  await client.webhooks.deliveries.retrieve("id");
  assert.deepEqual(requests, ["GET /api/v2/webhooks/deliveries/id"]);
});

test("webhooks.deliveries.resend", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"attempts":-2147483648,"created_at":"2023-12-31T23:59:59.999-05:30","endpoint":"webhook_endpoint_id_44","event":"event_id_47","event_type":"sample","id":"webhook_delivery_id_13","manual":true,"status":"in_flight"}',
  });
  await client.webhooks.deliveries.resend("id");
  assert.deepEqual(requests, ["POST /api/v2/webhooks/deliveries/id/resend"]);
});
