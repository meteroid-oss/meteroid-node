// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  parseJson,
  CreateFeatureRequestSerializer,
  AcceptFeatureRequestSerializer,
  DeclineFeatureRequestSerializer,
} from "../../src/index.js";
import { mock } from "./mock.js";

test("feature_requests.list", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"data":[{"created_at":"2023-12-31T23:59:59.999-05:30","customer":{"id":"customer_id_20","name":"sample"},"id":"sample","items":[{"type":"feature","feature":{"code":"sample","id":"feature_id_56"},"id":"sample"}],"message":"sample","source":"client","status":"declined"}],"has_more":true,"next_cursor":"sample"}',
  });
  await client.featureRequests.list();
  assert.deepEqual(requests, ["GET /api/v2/feature-requests"]);
});

test("feature_requests.create", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"created_at":"2023-12-31T23:59:59.999-05:30","customer":{"id":"customer_id_5","name":"sample"},"id":"sample","items":[{"type":"feature","feature":{"code":"sample","id":"feature_id_25"},"id":"sample"}],"message":"sample","source":"api","status":"open"}',
  });
  await client.featureRequests.create(
    CreateFeatureRequestSerializer.parse(
      parseJson('{"customer":"sample","items":[{"type":"feature","feature":"sample"}]}')
    )
  );
  assert.deepEqual(requests, ["POST /api/v2/feature-requests"]);
});

test("feature_requests.retrieve", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"created_at":"2023-12-31T23:59:59.999-05:30","customer":{"id":"customer_id_5","name":"sample"},"id":"sample","items":[{"type":"feature","feature":{"code":"sample","id":"feature_id_25"},"id":"sample"}],"message":"sample","source":"api","status":"open"}',
  });
  await client.featureRequests.retrieve("id");
  assert.deepEqual(requests, ["GET /api/v2/feature-requests/id"]);
});

test("feature_requests.accept", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"created_at":"2023-12-31T23:59:59.999-05:30","customer":{"id":"customer_id_5","name":"sample"},"id":"sample","items":[{"type":"feature","feature":{"code":"sample","id":"feature_id_25"},"id":"sample"}],"message":"sample","source":"api","status":"open"}',
  });
  await client.featureRequests.accept(
    "id",
    AcceptFeatureRequestSerializer.parse(parseJson("{}"))
  );
  assert.deepEqual(requests, ["POST /api/v2/feature-requests/id/accept"]);
});

test("feature_requests.decline", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"created_at":"2023-12-31T23:59:59.999-05:30","customer":{"id":"customer_id_5","name":"sample"},"id":"sample","items":[{"type":"feature","feature":{"code":"sample","id":"feature_id_25"},"id":"sample"}],"message":"sample","source":"api","status":"open"}',
  });
  await client.featureRequests.decline(
    "id",
    DeclineFeatureRequestSerializer.parse(parseJson("{}"))
  );
  assert.deepEqual(requests, ["POST /api/v2/feature-requests/id/decline"]);
});
