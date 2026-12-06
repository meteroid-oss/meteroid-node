// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import { parseJson, PutResourceSerializer } from "../../src/index.js";
import { mock } from "./mock.js";

test("resources.list", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"data":[{"archived":false,"attributes":{"alpha":"sample"},"id":"resource_id_2","key":"sample","type":{"code":"sample","id":"resource_type_id_60"}}],"has_more":true,"next_cursor":"sample"}',
  });
  await client.resources.list("id_or_external_id");
  assert.deepEqual(requests, ["GET /api/v2/customers/id_or_external_id/resources"]);
});

test("resources.retrieve", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"attributes":{"alpha":"sample"},"id":"resource_id_79","key":"sample","type":{"code":"sample","id":"resource_type_id_24"}}',
  });
  await client.resources.retrieve("id_or_external_id", "type", "key");
  assert.deepEqual(requests, [
    "GET /api/v2/customers/id_or_external_id/resources/type/key",
  ]);
});

test("resources.update", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"attributes":{"alpha":"sample"},"id":"resource_id_79","key":"sample","type":{"code":"sample","id":"resource_type_id_24"}}',
  });
  await client.resources.update(
    "id_or_external_id",
    "type",
    "key",
    PutResourceSerializer.parse(parseJson("{}"))
  );
  assert.deepEqual(requests, [
    "PUT /api/v2/customers/id_or_external_id/resources/type/key",
  ]);
});

test("resources.delete", async () => {
  const { client, requests } = mock({
    status: 204,
    contentType: null,
    body: "",
  });
  await client.resources.delete("id_or_external_id", "type", "key");
  assert.deepEqual(requests, [
    "DELETE /api/v2/customers/id_or_external_id/resources/type/key",
  ]);
});

test("resources.archive", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"attributes":{"alpha":"sample"},"id":"resource_id_79","key":"sample","type":{"code":"sample","id":"resource_type_id_24"}}',
  });
  await client.resources.archive("id_or_external_id", "type", "key");
  assert.deepEqual(requests, [
    "POST /api/v2/customers/id_or_external_id/resources/type/key/archive",
  ]);
});

test("resources.unarchive", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"attributes":{"alpha":"sample"},"id":"resource_id_79","key":"sample","type":{"code":"sample","id":"resource_type_id_24"}}',
  });
  await client.resources.unarchive("id_or_external_id", "type", "key");
  assert.deepEqual(requests, [
    "POST /api/v2/customers/id_or_external_id/resources/type/key/unarchive",
  ]);
});
