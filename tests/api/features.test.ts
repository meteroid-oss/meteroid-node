// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  parseJson,
  CreateFeatureSerializer,
  UpdateFeatureSerializer,
} from "../../src/index.js";
import { mock } from "./mock.js";

test("features.list", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"data":[{"archived":false,"code":"sample","created_at":"2024-03-15T10:30:45.123+02:00","custom_properties":{"alpha":{"key":"value","count":3,"ratio":0.5,"flags":[true,false],"nested":{"ok":true}}},"defaults":[{"created_at":"2024-03-15T10:30:45.123+02:00","effect":"raise_to","feature":"sample","id":"entitlement_id_94","level":"resource_type","owner":{"id":"sample","type":"feature_everyone"},"updated_at":"2024-03-15T10:30:45.123+02:00","value":{"type":"on"}}],"id":"feature_id_47","name":"sample","status":"disabled","type":{"type":"boolean"},"updated_at":"2023-12-31T23:59:59.999-05:30"}],"has_more":true,"next_cursor":"sample"}',
  });
  await client.features.list();
  assert.deepEqual(requests, ["GET /api/v2/features"]);
});

test("features.create", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":true,"code":"sample","created_at":"2024-03-15T10:30:45.123+02:00","custom_properties":{"alpha":{"key":"value","count":3,"ratio":0.5,"flags":[true,false],"nested":{"ok":true}}},"defaults":[{"created_at":"2024-03-15T10:30:45.123+02:00","effect":"set","feature":"sample","id":"entitlement_id_58","level":"resource_type","owner":{"id":"sample","type":"quote"},"updated_at":"2023-12-31T23:59:59.999-05:30","value":{"type":"on"}}],"id":"feature_id_99","name":"sample","status":"disabled","type":{"type":"boolean"},"updated_at":"2023-12-31T23:59:59.999-05:30"}',
  });
  await client.features.create(
    CreateFeatureSerializer.parse(
      parseJson('{"code":"sample","name":"sample","type":{"type":"boolean"}}')
    )
  );
  assert.deepEqual(requests, ["POST /api/v2/features"]);
});

test("features.retrieve", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":true,"code":"sample","created_at":"2024-03-15T10:30:45.123+02:00","custom_properties":{"alpha":{"key":"value","count":3,"ratio":0.5,"flags":[true,false],"nested":{"ok":true}}},"defaults":[{"created_at":"2024-03-15T10:30:45.123+02:00","effect":"set","feature":"sample","id":"entitlement_id_58","level":"resource_type","owner":{"id":"sample","type":"quote"},"updated_at":"2023-12-31T23:59:59.999-05:30","value":{"type":"on"}}],"id":"feature_id_99","name":"sample","status":"disabled","type":{"type":"boolean"},"updated_at":"2023-12-31T23:59:59.999-05:30"}',
  });
  await client.features.retrieve("id_or_code");
  assert.deepEqual(requests, ["GET /api/v2/features/id_or_code"]);
});

test("features.update", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":true,"code":"sample","created_at":"2024-03-15T10:30:45.123+02:00","custom_properties":{"alpha":{"key":"value","count":3,"ratio":0.5,"flags":[true,false],"nested":{"ok":true}}},"defaults":[{"created_at":"2024-03-15T10:30:45.123+02:00","effect":"set","feature":"sample","id":"entitlement_id_58","level":"resource_type","owner":{"id":"sample","type":"quote"},"updated_at":"2023-12-31T23:59:59.999-05:30","value":{"type":"on"}}],"id":"feature_id_99","name":"sample","status":"disabled","type":{"type":"boolean"},"updated_at":"2023-12-31T23:59:59.999-05:30"}',
  });
  await client.features.update(
    "id_or_code",
    UpdateFeatureSerializer.parse(parseJson("{}"))
  );
  assert.deepEqual(requests, ["PATCH /api/v2/features/id_or_code"]);
});

test("features.archive", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":true,"code":"sample","created_at":"2024-03-15T10:30:45.123+02:00","custom_properties":{"alpha":{"key":"value","count":3,"ratio":0.5,"flags":[true,false],"nested":{"ok":true}}},"defaults":[{"created_at":"2024-03-15T10:30:45.123+02:00","effect":"set","feature":"sample","id":"entitlement_id_58","level":"resource_type","owner":{"id":"sample","type":"quote"},"updated_at":"2023-12-31T23:59:59.999-05:30","value":{"type":"on"}}],"id":"feature_id_99","name":"sample","status":"disabled","type":{"type":"boolean"},"updated_at":"2023-12-31T23:59:59.999-05:30"}',
  });
  await client.features.archive("id_or_code");
  assert.deepEqual(requests, ["POST /api/v2/features/id_or_code/archive"]);
});

test("features.disable", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":true,"code":"sample","created_at":"2024-03-15T10:30:45.123+02:00","custom_properties":{"alpha":{"key":"value","count":3,"ratio":0.5,"flags":[true,false],"nested":{"ok":true}}},"defaults":[{"created_at":"2024-03-15T10:30:45.123+02:00","effect":"set","feature":"sample","id":"entitlement_id_58","level":"resource_type","owner":{"id":"sample","type":"quote"},"updated_at":"2023-12-31T23:59:59.999-05:30","value":{"type":"on"}}],"id":"feature_id_99","name":"sample","status":"disabled","type":{"type":"boolean"},"updated_at":"2023-12-31T23:59:59.999-05:30"}',
  });
  await client.features.disable("id_or_code");
  assert.deepEqual(requests, ["POST /api/v2/features/id_or_code/disable"]);
});

test("features.enable", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":true,"code":"sample","created_at":"2024-03-15T10:30:45.123+02:00","custom_properties":{"alpha":{"key":"value","count":3,"ratio":0.5,"flags":[true,false],"nested":{"ok":true}}},"defaults":[{"created_at":"2024-03-15T10:30:45.123+02:00","effect":"set","feature":"sample","id":"entitlement_id_58","level":"resource_type","owner":{"id":"sample","type":"quote"},"updated_at":"2023-12-31T23:59:59.999-05:30","value":{"type":"on"}}],"id":"feature_id_99","name":"sample","status":"disabled","type":{"type":"boolean"},"updated_at":"2023-12-31T23:59:59.999-05:30"}',
  });
  await client.features.enable("id_or_code");
  assert.deepEqual(requests, ["POST /api/v2/features/id_or_code/enable"]);
});

test("features.unarchive", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":true,"code":"sample","created_at":"2024-03-15T10:30:45.123+02:00","custom_properties":{"alpha":{"key":"value","count":3,"ratio":0.5,"flags":[true,false],"nested":{"ok":true}}},"defaults":[{"created_at":"2024-03-15T10:30:45.123+02:00","effect":"set","feature":"sample","id":"entitlement_id_58","level":"resource_type","owner":{"id":"sample","type":"quote"},"updated_at":"2023-12-31T23:59:59.999-05:30","value":{"type":"on"}}],"id":"feature_id_99","name":"sample","status":"disabled","type":{"type":"boolean"},"updated_at":"2023-12-31T23:59:59.999-05:30"}',
  });
  await client.features.unarchive("id_or_code");
  assert.deepEqual(requests, ["POST /api/v2/features/id_or_code/unarchive"]);
});
