// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  parseJson,
  CreateProductSerializer,
  UpdateProductSerializer,
} from "../../src/index.js";
import { mock } from "./mock.js";

test("products.list", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"data":[{"archived":false,"code":"sample","created_at":"2024-03-15T10:30:45.123+02:00","entitlements":[{"created_at":"2024-03-15T10:30:45.123+02:00","effect":"raise_to","feature":"sample","id":"entitlement_id_94","level":"resource_type","owner":{"id":"sample","type":"feature_everyone"},"updated_at":"2024-03-15T10:30:45.123+02:00","value":{"type":"on"}}],"family":{"code":"sample","id":"product_family_id_23"},"id":"product_id_47","name":"sample"}],"has_more":true,"next_cursor":"sample"}',
  });
  await client.products.list();
  assert.deepEqual(requests, ["GET /api/v2/products"]);
});

test("products.create", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"code":"sample","created_at":"2024-03-15T10:30:45.123+02:00","entitlements":[{"created_at":"2024-03-15T10:30:45.123+02:00","effect":"set","feature":"sample","id":"entitlement_id_58","level":"resource_type","owner":{"id":"sample","type":"quote"},"updated_at":"2023-12-31T23:59:59.999-05:30","value":{"type":"on"}}],"family":{"code":"sample","id":"product_family_id_58"},"id":"product_id_99","name":"sample"}',
  });
  await client.products.create(
    CreateProductSerializer.parse(parseJson('{"name":"sample"}'))
  );
  assert.deepEqual(requests, ["POST /api/v2/products"]);
});

test("products.retrieve", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"code":"sample","created_at":"2024-03-15T10:30:45.123+02:00","entitlements":[{"created_at":"2024-03-15T10:30:45.123+02:00","effect":"set","feature":"sample","id":"entitlement_id_58","level":"resource_type","owner":{"id":"sample","type":"quote"},"updated_at":"2023-12-31T23:59:59.999-05:30","value":{"type":"on"}}],"family":{"code":"sample","id":"product_family_id_58"},"id":"product_id_99","name":"sample"}',
  });
  await client.products.retrieve("id_or_code");
  assert.deepEqual(requests, ["GET /api/v2/products/id_or_code"]);
});

test("products.update", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"code":"sample","created_at":"2024-03-15T10:30:45.123+02:00","entitlements":[{"created_at":"2024-03-15T10:30:45.123+02:00","effect":"set","feature":"sample","id":"entitlement_id_58","level":"resource_type","owner":{"id":"sample","type":"quote"},"updated_at":"2023-12-31T23:59:59.999-05:30","value":{"type":"on"}}],"family":{"code":"sample","id":"product_family_id_58"},"id":"product_id_99","name":"sample"}',
  });
  await client.products.update(
    "id_or_code",
    UpdateProductSerializer.parse(parseJson("{}"))
  );
  assert.deepEqual(requests, ["PATCH /api/v2/products/id_or_code"]);
});

test("products.archive", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"code":"sample","created_at":"2024-03-15T10:30:45.123+02:00","entitlements":[{"created_at":"2024-03-15T10:30:45.123+02:00","effect":"set","feature":"sample","id":"entitlement_id_58","level":"resource_type","owner":{"id":"sample","type":"quote"},"updated_at":"2023-12-31T23:59:59.999-05:30","value":{"type":"on"}}],"family":{"code":"sample","id":"product_family_id_58"},"id":"product_id_99","name":"sample"}',
  });
  await client.products.archive("id_or_code");
  assert.deepEqual(requests, ["POST /api/v2/products/id_or_code/archive"]);
});

test("products.unarchive", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"code":"sample","created_at":"2024-03-15T10:30:45.123+02:00","entitlements":[{"created_at":"2024-03-15T10:30:45.123+02:00","effect":"set","feature":"sample","id":"entitlement_id_58","level":"resource_type","owner":{"id":"sample","type":"quote"},"updated_at":"2023-12-31T23:59:59.999-05:30","value":{"type":"on"}}],"family":{"code":"sample","id":"product_family_id_58"},"id":"product_id_99","name":"sample"}',
  });
  await client.products.unarchive("id_or_code");
  assert.deepEqual(requests, ["POST /api/v2/products/id_or_code/unarchive"]);
});
