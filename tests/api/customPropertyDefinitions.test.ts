// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  parseJson,
  CreateCustomPropertyDefinitionSerializer,
  UpdateCustomPropertyDefinitionSerializer,
} from "../../src/index.js";
import { mock } from "./mock.js";

test("custom_property_definitions.list", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"data":[{"archived":false,"config":{},"created_at":"2024-03-15T10:30:45.123+02:00","display_order":2147483647,"entity_type":"feature","id":"custom_property_definition_id_47","key":"sample","name":"sample","required":false,"type":"date"}],"has_more":true,"next_cursor":"sample"}',
  });
  await client.customPropertyDefinitions.list();
  assert.deepEqual(requests, ["GET /api/v2/custom-property-definitions"]);
});

test("custom_property_definitions.create", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"config":{},"created_at":"2024-03-15T10:30:45.123+02:00","display_order":-123456789,"entity_type":"invoice","id":"custom_property_definition_id_99","key":"sample","name":"sample","required":true,"type":"date"}',
  });
  await client.customPropertyDefinitions.create(
    CreateCustomPropertyDefinitionSerializer.parse(
      parseJson(
        '{"entity_type":"subscription","key":"sample","name":"sample","type":"email"}'
      )
    )
  );
  assert.deepEqual(requests, ["POST /api/v2/custom-property-definitions"]);
});

test("custom_property_definitions.retrieve", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"config":{},"created_at":"2024-03-15T10:30:45.123+02:00","display_order":-123456789,"entity_type":"invoice","id":"custom_property_definition_id_99","key":"sample","name":"sample","required":true,"type":"date"}',
  });
  await client.customPropertyDefinitions.retrieve("id");
  assert.deepEqual(requests, ["GET /api/v2/custom-property-definitions/id"]);
});

test("custom_property_definitions.update", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"config":{},"created_at":"2024-03-15T10:30:45.123+02:00","display_order":-123456789,"entity_type":"invoice","id":"custom_property_definition_id_99","key":"sample","name":"sample","required":true,"type":"date"}',
  });
  await client.customPropertyDefinitions.update(
    "id",
    UpdateCustomPropertyDefinitionSerializer.parse(parseJson("{}"))
  );
  assert.deepEqual(requests, ["PATCH /api/v2/custom-property-definitions/id"]);
});

test("custom_property_definitions.archive", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"config":{},"created_at":"2024-03-15T10:30:45.123+02:00","display_order":-123456789,"entity_type":"invoice","id":"custom_property_definition_id_99","key":"sample","name":"sample","required":true,"type":"date"}',
  });
  await client.customPropertyDefinitions.archive("id");
  assert.deepEqual(requests, ["POST /api/v2/custom-property-definitions/id/archive"]);
});

test("custom_property_definitions.unarchive", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"config":{},"created_at":"2024-03-15T10:30:45.123+02:00","display_order":-123456789,"entity_type":"invoice","id":"custom_property_definition_id_99","key":"sample","name":"sample","required":true,"type":"date"}',
  });
  await client.customPropertyDefinitions.unarchive("id");
  assert.deepEqual(requests, ["POST /api/v2/custom-property-definitions/id/unarchive"]);
});
