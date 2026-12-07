// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  parseJson,
  CreateResourceTypeSerializer,
  UpdateResourceTypeSerializer,
} from "../../src/index.js";
import { mock } from "./mock.js";

test("resource_types.list", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"data":[{"archived":false,"attributes":{"alpha":["sample"]},"code":"sample","created_at":"2023-12-31T23:59:59.999-05:30","id":"resource_type_id_0","keys":["sample"],"name":"sample","plural_name":"sample"}]}',
  });
  await client.resourceTypes.list();
  assert.deepEqual(requests, ["GET /api/v2/resource-types"]);
});

test("resource_types.create", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"attributes":{"alpha":["sample"]},"code":"sample","created_at":"2023-12-31T23:59:59.999-05:30","id":"resource_type_id_90","keys":["sample"],"name":"sample","plural_name":"sample"}',
  });
  await client.resourceTypes.create(
    CreateResourceTypeSerializer.parse(
      parseJson(
        '{"code":"sample","keys":["sample"],"name":"sample","plural_name":"sample"}'
      )
    )
  );
  assert.deepEqual(requests, ["POST /api/v2/resource-types"]);
});

test("resource_types.retrieve", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"attributes":{"alpha":["sample"]},"code":"sample","created_at":"2023-12-31T23:59:59.999-05:30","id":"resource_type_id_90","keys":["sample"],"name":"sample","plural_name":"sample"}',
  });
  await client.resourceTypes.retrieve("id_or_code");
  assert.deepEqual(requests, ["GET /api/v2/resource-types/id_or_code"]);
});

test("resource_types.update", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"attributes":{"alpha":["sample"]},"code":"sample","created_at":"2023-12-31T23:59:59.999-05:30","id":"resource_type_id_90","keys":["sample"],"name":"sample","plural_name":"sample"}',
  });
  await client.resourceTypes.update(
    "id_or_code",
    UpdateResourceTypeSerializer.parse(parseJson("{}"))
  );
  assert.deepEqual(requests, ["PATCH /api/v2/resource-types/id_or_code"]);
});

test("resource_types.archive", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"attributes":{"alpha":["sample"]},"code":"sample","created_at":"2023-12-31T23:59:59.999-05:30","id":"resource_type_id_90","keys":["sample"],"name":"sample","plural_name":"sample"}',
  });
  await client.resourceTypes.archive("id_or_code");
  assert.deepEqual(requests, ["POST /api/v2/resource-types/id_or_code/archive"]);
});

test("resource_types.unarchive", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"attributes":{"alpha":["sample"]},"code":"sample","created_at":"2023-12-31T23:59:59.999-05:30","id":"resource_type_id_90","keys":["sample"],"name":"sample","plural_name":"sample"}',
  });
  await client.resourceTypes.unarchive("id_or_code");
  assert.deepEqual(requests, ["POST /api/v2/resource-types/id_or_code/unarchive"]);
});
