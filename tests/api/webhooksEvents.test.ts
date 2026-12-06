// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import { mock } from "./mock.js";

test("webhooks.events.list", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"data":[{"type":"addon.archived","api_version":"sample","created_at":"2023-12-31T23:59:59.999-05:30","data":{"archived":false,"charge":{"product":"sample"},"code":"sample","created_at":"2024-03-15T10:30:45.123+02:00","entitlements":[{"created_at":"2023-12-31T23:59:59.999-05:30","effect":"raise_to","feature":"sample","id":"entitlement_id_9","level":"resource_type","owner":{"id":"sample","type":"plan"},"updated_at":"2024-03-15T10:30:45.123+02:00","value":{"type":"on"}}],"id":"add_on_id_35","name":"sample","self_serviceable":false},"id":"event_id_90"}],"has_more":true,"next_cursor":"sample"}',
  });
  await client.webhooks.events.list();
  assert.deepEqual(requests, ["GET /api/v2/webhooks/events"]);
});

test("webhooks.events.retrieve", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"type":"addon.archived","api_version":"sample","created_at":"2024-03-15T10:30:45.123+02:00","data":{"archived":true,"charge":{"product":"sample"},"code":"sample","created_at":"2023-12-31T23:59:59.999-05:30","entitlements":[{"created_at":"2024-03-15T10:30:45.123+02:00","effect":"raise_to","feature":"sample","id":"entitlement_id_12","level":"resource_type","owner":{"id":"sample","type":"feature"},"updated_at":"2024-03-15T10:30:45.123+02:00","value":{"type":"on"}}],"id":"add_on_id_73","name":"sample","self_serviceable":true},"id":"event_id_44"}',
  });
  await client.webhooks.events.retrieve("id");
  assert.deepEqual(requests, ["GET /api/v2/webhooks/events/id"]);
});
