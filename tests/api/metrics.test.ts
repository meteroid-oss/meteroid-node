// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  parseJson,
  CreateMetricSerializer,
  UpdateMetricSerializer,
  PreviewAttributionSerializer,
} from "../../src/index.js";
import { mock } from "./mock.js";

test("metrics.list", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"data":[{"aggregation":"mean","archived":true,"attributed_to":{"type":"customer"},"code":"sample","counts_money":true,"created_at":"2023-12-31T23:59:59.999-05:30","event_code":"sample","family":{"code":"sample","id":"product_family_id_83"},"filters":[{"op":"not_equal","property":"sample","values":["sample"]}],"id":"billable_metric_id_67","name":"sample"}],"has_more":true,"next_cursor":"sample"}',
  });
  await client.metrics.list();
  assert.deepEqual(requests, ["GET /api/v2/metrics"]);
});

test("metrics.create", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"aggregation":"max","archived":false,"attributed_to":{"type":"customer"},"code":"sample","counts_money":false,"created_at":"2024-03-15T10:30:45.123+02:00","event_code":"sample","family":{"code":"sample","id":"product_family_id_8"},"filters":[{"op":"not_in","property":"sample","values":["sample"]}],"id":"billable_metric_id_31","name":"sample"}',
  });
  await client.metrics.create(
    CreateMetricSerializer.parse(parseJson('{"aggregation":"max","name":"sample"}'))
  );
  assert.deepEqual(requests, ["POST /api/v2/metrics"]);
});

test("metrics.retrieve", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"aggregation":"max","archived":false,"attributed_to":{"type":"customer"},"code":"sample","counts_money":false,"created_at":"2024-03-15T10:30:45.123+02:00","event_code":"sample","family":{"code":"sample","id":"product_family_id_8"},"filters":[{"op":"not_in","property":"sample","values":["sample"]}],"id":"billable_metric_id_31","name":"sample"}',
  });
  await client.metrics.retrieve("id_or_code");
  assert.deepEqual(requests, ["GET /api/v2/metrics/id_or_code"]);
});

test("metrics.update", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"aggregation":"max","archived":false,"attributed_to":{"type":"customer"},"code":"sample","counts_money":false,"created_at":"2024-03-15T10:30:45.123+02:00","event_code":"sample","family":{"code":"sample","id":"product_family_id_8"},"filters":[{"op":"not_in","property":"sample","values":["sample"]}],"id":"billable_metric_id_31","name":"sample"}',
  });
  await client.metrics.update(
    "id_or_code",
    UpdateMetricSerializer.parse(parseJson("{}"))
  );
  assert.deepEqual(requests, ["PATCH /api/v2/metrics/id_or_code"]);
});

test("metrics.archive", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"aggregation":"max","archived":false,"attributed_to":{"type":"customer"},"code":"sample","counts_money":false,"created_at":"2024-03-15T10:30:45.123+02:00","event_code":"sample","family":{"code":"sample","id":"product_family_id_8"},"filters":[{"op":"not_in","property":"sample","values":["sample"]}],"id":"billable_metric_id_31","name":"sample"}',
  });
  await client.metrics.archive("id_or_code");
  assert.deepEqual(requests, ["POST /api/v2/metrics/id_or_code/archive"]);
});

test("metrics.preview_attribution", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"additive":false,"customer_subscriptions":"12345.6789","draft_invoices":-2147483648,"from":"2024-03-15T10:30:45.123+02:00","not_billed":"-0.000123","resource_subscriptions":"12345.6789","sampled":false,"sampled_customers":123456789,"until":"2023-12-31T23:59:59.999-05:30"}',
  });
  await client.metrics.previewAttribution(
    "id_or_code",
    PreviewAttributionSerializer.parse(parseJson('{"attributed_to":{"type":"customer"}}'))
  );
  assert.deepEqual(requests, ["POST /api/v2/metrics/id_or_code/attribution/preview"]);
});

test("metrics.unarchive", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"aggregation":"max","archived":false,"attributed_to":{"type":"customer"},"code":"sample","counts_money":false,"created_at":"2024-03-15T10:30:45.123+02:00","event_code":"sample","family":{"code":"sample","id":"product_family_id_8"},"filters":[{"op":"not_in","property":"sample","values":["sample"]}],"id":"billable_metric_id_31","name":"sample"}',
  });
  await client.metrics.unarchive("id_or_code");
  assert.deepEqual(requests, ["POST /api/v2/metrics/id_or_code/unarchive"]);
});
