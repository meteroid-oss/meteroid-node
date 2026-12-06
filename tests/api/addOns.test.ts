// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  parseJson,
  CreateAddOnSerializer,
  UpdateAddOnSerializer,
} from "../../src/index.js";
import { mock } from "./mock.js";

test("add_ons.list", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"data":[{"archived":false,"charge":{"product":"sample"},"code":"sample","created_at":"2024-03-15T10:30:45.123+02:00","entitlements":[{"created_at":"2024-03-15T10:30:45.123+02:00","effect":"raise_to","feature":"sample","id":"entitlement_id_94","level":"resource_type","owner":{"id":"sample","type":"feature_everyone"},"updated_at":"2024-03-15T10:30:45.123+02:00","value":{"type":"on"}}],"id":"add_on_id_78","name":"sample","self_serviceable":false}],"has_more":true,"next_cursor":"sample"}',
  });
  await client.addOns.list();
  assert.deepEqual(requests, ["GET /api/v2/add-ons"]);
});

test("add_ons.create", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"charge":{"product":"sample"},"code":"sample","created_at":"2024-03-15T10:30:45.123+02:00","entitlements":[{"created_at":"2024-03-15T10:30:45.123+02:00","effect":"set","feature":"sample","id":"entitlement_id_58","level":"resource_type","owner":{"id":"sample","type":"quote"},"updated_at":"2023-12-31T23:59:59.999-05:30","value":{"type":"on"}}],"id":"add_on_id_13","name":"sample","self_serviceable":true}',
  });
  await client.addOns.create(
    CreateAddOnSerializer.parse(
      parseJson('{"charge":{"product":"sample"},"name":"sample"}')
    )
  );
  assert.deepEqual(requests, ["POST /api/v2/add-ons"]);
});

test("add_ons.retrieve", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"charge":{"product":"sample"},"code":"sample","created_at":"2024-03-15T10:30:45.123+02:00","entitlements":[{"created_at":"2024-03-15T10:30:45.123+02:00","effect":"set","feature":"sample","id":"entitlement_id_58","level":"resource_type","owner":{"id":"sample","type":"quote"},"updated_at":"2023-12-31T23:59:59.999-05:30","value":{"type":"on"}}],"id":"add_on_id_13","name":"sample","self_serviceable":true}',
  });
  await client.addOns.retrieve("id_or_code");
  assert.deepEqual(requests, ["GET /api/v2/add-ons/id_or_code"]);
});

test("add_ons.update", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"charge":{"product":"sample"},"code":"sample","created_at":"2024-03-15T10:30:45.123+02:00","entitlements":[{"created_at":"2024-03-15T10:30:45.123+02:00","effect":"set","feature":"sample","id":"entitlement_id_58","level":"resource_type","owner":{"id":"sample","type":"quote"},"updated_at":"2023-12-31T23:59:59.999-05:30","value":{"type":"on"}}],"id":"add_on_id_13","name":"sample","self_serviceable":true}',
  });
  await client.addOns.update("id_or_code", UpdateAddOnSerializer.parse(parseJson("{}")));
  assert.deepEqual(requests, ["PATCH /api/v2/add-ons/id_or_code"]);
});

test("add_ons.archive", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"charge":{"product":"sample"},"code":"sample","created_at":"2024-03-15T10:30:45.123+02:00","entitlements":[{"created_at":"2024-03-15T10:30:45.123+02:00","effect":"set","feature":"sample","id":"entitlement_id_58","level":"resource_type","owner":{"id":"sample","type":"quote"},"updated_at":"2023-12-31T23:59:59.999-05:30","value":{"type":"on"}}],"id":"add_on_id_13","name":"sample","self_serviceable":true}',
  });
  await client.addOns.archive("id_or_code");
  assert.deepEqual(requests, ["POST /api/v2/add-ons/id_or_code/archive"]);
});

test("add_ons.unarchive", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"charge":{"product":"sample"},"code":"sample","created_at":"2024-03-15T10:30:45.123+02:00","entitlements":[{"created_at":"2024-03-15T10:30:45.123+02:00","effect":"set","feature":"sample","id":"entitlement_id_58","level":"resource_type","owner":{"id":"sample","type":"quote"},"updated_at":"2023-12-31T23:59:59.999-05:30","value":{"type":"on"}}],"id":"add_on_id_13","name":"sample","self_serviceable":true}',
  });
  await client.addOns.unarchive("id_or_code");
  assert.deepEqual(requests, ["POST /api/v2/add-ons/id_or_code/unarchive"]);
});
