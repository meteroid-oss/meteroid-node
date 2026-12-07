// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  parseJson,
  CreateWebhookEndpointSerializer,
  UpdateWebhookEndpointSerializer,
} from "../../src/index.js";
import { mock } from "./mock.js";

test("webhooks.endpoints.list", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"data":[{"archived":false,"consecutive_failures":2147483647,"created_at":"2023-12-31T23:59:59.999-05:30","disabled":true,"event_types":["plan.published"],"headers":[{"name":"sample","sensitive":true,"set":true}],"id":"webhook_endpoint_id_39","max_in_flight":-2147483648,"needs_setup":false,"url":"sample"}],"has_more":true,"next_cursor":"sample"}',
  });
  await client.webhooks.endpoints.list();
  assert.deepEqual(requests, ["GET /api/v2/webhooks/endpoints"]);
});

test("webhooks.endpoints.create", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"consecutive_failures":2147483647,"created_at":"2023-12-31T23:59:59.999-05:30","disabled":true,"event_types":["plan.published"],"headers":[{"name":"sample","sensitive":true,"set":true}],"id":"webhook_endpoint_id_39","max_in_flight":-2147483648,"needs_setup":false,"url":"sample","secret":"sample"}',
  });
  await client.webhooks.endpoints.create(
    CreateWebhookEndpointSerializer.parse(parseJson('{"url":"sample"}'))
  );
  assert.deepEqual(requests, ["POST /api/v2/webhooks/endpoints"]);
});

test("webhooks.endpoints.retrieve", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":true,"consecutive_failures":123456789,"created_at":"2023-12-31T23:59:59.999-05:30","disabled":false,"event_types":["wallet.auto_top_up_cap_reached"],"headers":[{"name":"sample","sensitive":false,"set":false}],"id":"webhook_endpoint_id_1","max_in_flight":-2147483648,"needs_setup":false,"url":"sample"}',
  });
  await client.webhooks.endpoints.retrieve("id");
  assert.deepEqual(requests, ["GET /api/v2/webhooks/endpoints/id"]);
});

test("webhooks.endpoints.update", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":true,"consecutive_failures":123456789,"created_at":"2023-12-31T23:59:59.999-05:30","disabled":false,"event_types":["wallet.auto_top_up_cap_reached"],"headers":[{"name":"sample","sensitive":false,"set":false}],"id":"webhook_endpoint_id_1","max_in_flight":-2147483648,"needs_setup":false,"url":"sample"}',
  });
  await client.webhooks.endpoints.update(
    "id",
    UpdateWebhookEndpointSerializer.parse(parseJson("{}"))
  );
  assert.deepEqual(requests, ["PATCH /api/v2/webhooks/endpoints/id"]);
});

test("webhooks.endpoints.archive", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":true,"consecutive_failures":123456789,"created_at":"2023-12-31T23:59:59.999-05:30","disabled":false,"event_types":["wallet.auto_top_up_cap_reached"],"headers":[{"name":"sample","sensitive":false,"set":false}],"id":"webhook_endpoint_id_1","max_in_flight":-2147483648,"needs_setup":false,"url":"sample"}',
  });
  await client.webhooks.endpoints.archive("id");
  assert.deepEqual(requests, ["POST /api/v2/webhooks/endpoints/id/archive"]);
});

test("webhooks.endpoints.list_deliveries", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"data":[{"attempts":-123456789,"created_at":"2024-03-15T10:30:45.123+02:00","endpoint":"webhook_endpoint_id_90","event":"event_id_67","event_type":"sample","id":"webhook_delivery_id_78","manual":false,"status":"succeeded"}],"has_more":true,"next_cursor":"sample"}',
  });
  await client.webhooks.endpoints.listDeliveries("id");
  assert.deepEqual(requests, ["GET /api/v2/webhooks/endpoints/id/deliveries"]);
});

test("webhooks.endpoints.rotate_secret", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"secret":"sample"}',
  });
  await client.webhooks.endpoints.rotateSecret("id");
  assert.deepEqual(requests, ["POST /api/v2/webhooks/endpoints/id/rotate-secret"]);
});

test("webhooks.endpoints.retrieve_secret", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"secret":"sample"}',
  });
  await client.webhooks.endpoints.retrieveSecret("id");
  assert.deepEqual(requests, ["GET /api/v2/webhooks/endpoints/id/secret"]);
});

test("webhooks.endpoints.test", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"attempts":-2147483648,"created_at":"2023-12-31T23:59:59.999-05:30","endpoint":"webhook_endpoint_id_44","event":"event_id_47","event_type":"sample","id":"webhook_delivery_id_13","manual":true,"status":"in_flight"}',
  });
  await client.webhooks.endpoints.test("id");
  assert.deepEqual(requests, ["POST /api/v2/webhooks/endpoints/id/test"]);
});
