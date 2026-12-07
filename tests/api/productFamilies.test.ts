// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  parseJson,
  CreateProductFamilySerializer,
  UpdateProductFamilySerializer,
} from "../../src/index.js";
import { mock } from "./mock.js";

test("product_families.list", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"data":[{"archived":false,"code":"sample","created_at":"2024-03-15T10:30:45.123+02:00","id":"product_family_id_90","name":"sample"}],"has_more":true,"next_cursor":"sample"}',
  });
  await client.productFamilies.list();
  assert.deepEqual(requests, ["GET /api/v2/product-families"]);
});

test("product_families.create", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"code":"sample","created_at":"2023-12-31T23:59:59.999-05:30","id":"product_family_id_44","name":"sample"}',
  });
  await client.productFamilies.create(
    CreateProductFamilySerializer.parse(parseJson('{"name":"sample"}'))
  );
  assert.deepEqual(requests, ["POST /api/v2/product-families"]);
});

test("product_families.retrieve", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"code":"sample","created_at":"2023-12-31T23:59:59.999-05:30","id":"product_family_id_44","name":"sample"}',
  });
  await client.productFamilies.retrieve("id_or_code");
  assert.deepEqual(requests, ["GET /api/v2/product-families/id_or_code"]);
});

test("product_families.update", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"code":"sample","created_at":"2023-12-31T23:59:59.999-05:30","id":"product_family_id_44","name":"sample"}',
  });
  await client.productFamilies.update(
    "id_or_code",
    UpdateProductFamilySerializer.parse(parseJson("{}"))
  );
  assert.deepEqual(requests, ["PATCH /api/v2/product-families/id_or_code"]);
});

test("product_families.archive", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"code":"sample","created_at":"2023-12-31T23:59:59.999-05:30","id":"product_family_id_44","name":"sample"}',
  });
  await client.productFamilies.archive("id_or_code");
  assert.deepEqual(requests, ["POST /api/v2/product-families/id_or_code/archive"]);
});

test("product_families.unarchive", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"code":"sample","created_at":"2023-12-31T23:59:59.999-05:30","id":"product_family_id_44","name":"sample"}',
  });
  await client.productFamilies.unarchive("id_or_code");
  assert.deepEqual(requests, ["POST /api/v2/product-families/id_or_code/unarchive"]);
});
