// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import { parseJson, EstimateUsageSerializer } from "../../src/index.js";
import { mock } from "./mock.js";

test("usage.retrieve_unattributed", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"from":"2023-12-31T23:59:59.999-05:30","metrics":[{"from":"2023-12-31T23:59:59.999-05:30","metric":{"code":"sample","id":"billable_metric_id_88"},"name":"sample","quantity":"12345.6789","subscriptions":[{"id":"subscription_id_91"}],"to":"2024-03-15T10:30:45.123+02:00"}],"to":"2023-12-31T23:59:59.999-05:30"}',
  });
  await client.usage.retrieveUnattributed("id_or_external_id");
  assert.deepEqual(requests, [
    "GET /api/v2/customers/id_or_external_id/usage/unattributed",
  ]);
});

test("usage.retrieve_for_subscription", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"from":"2024-03-15T10:30:45.123+02:00","metrics":[{"groups":[{"dimensions":{"alpha":"sample"},"quantity":"-0.000123"}],"metric":{"code":"sample","id":"billable_metric_id_97"},"name":"sample","quantity":"-0.000123"}],"to":"2023-12-31T23:59:59.999-05:30"}',
  });
  await client.usage.retrieveForSubscription("id_or_external_id");
  assert.deepEqual(requests, ["GET /api/v2/subscriptions/id_or_external_id/usage"]);
});

test("usage.estimate", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"complete":false,"computed_at":"2024-03-15T10:30:45.123+02:00","metrics":[{"metric":{"code":"sample","id":"billable_metric_id_95"},"name":"sample"}],"timestamp":"2024-03-15T10:30:45.123+02:00","totals":[{"amount_decimal":"12345.6789"}]}',
  });
  await client.usage.estimate(
    "id_or_external_id",
    EstimateUsageSerializer.parse(parseJson('{"code":"sample"}'))
  );
  assert.deepEqual(requests, [
    "POST /api/v2/subscriptions/id_or_external_id/usage/estimate",
  ]);
});
