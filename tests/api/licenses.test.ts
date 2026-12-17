// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  parseJson,
  CreateLicenseSerializer,
  RevokeLicenseSerializer,
  SignOfflineLicenseSerializer,
} from "../../src/index.js";
import { mock } from "./mock.js";

test("licenses.list", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"data":[{"auto_issued":false,"created_at":"2023-12-31T23:59:59.999-05:30","customer":{"id":"customer_id_41","name":"sample"},"delivery":"online","ephemeral_hours":-2147483648,"has_activation_code":true,"id":"license_id_78","instance_id":"sample","last_refreshed_at":"2023-12-31T23:59:59.999-05:30","metadata":{"alpha":"sample"},"revoked_at":"2023-12-31T23:59:59.999-05:30","revoked_immediately":false,"status":"revoked","subscription":{"id":"subscription_id_8"},"validity_days":-123456789}],"has_more":true,"next_cursor":"sample"}',
  });
  await client.licenses.list();
  assert.deepEqual(requests, ["GET /api/v2/licenses"]);
});

test("licenses.create", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"auto_issued":false,"created_at":"2023-12-31T23:59:59.999-05:30","customer":{"id":"customer_id_41","name":"sample"},"delivery":"online","ephemeral_hours":-2147483648,"has_activation_code":true,"id":"license_id_78","instance_id":"sample","last_refreshed_at":"2023-12-31T23:59:59.999-05:30","metadata":{"alpha":"sample"},"revoked_at":"2023-12-31T23:59:59.999-05:30","revoked_immediately":false,"status":"revoked","subscription":{"id":"subscription_id_8"},"validity_days":-123456789}',
  });
  await client.licenses.create(CreateLicenseSerializer.parse(parseJson("{}")));
  assert.deepEqual(requests, ["POST /api/v2/licenses"]);
});

test("licenses.retrieve", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"auto_issued":false,"created_at":"2024-03-15T10:30:45.123+02:00","customer":{"id":"customer_id_19","name":"sample"},"delivery":"offline","ephemeral_hours":-2147483648,"has_activation_code":true,"id":"license_id_13","instance_id":"sample","last_refreshed_at":"2023-12-31T23:59:59.999-05:30","metadata":{"alpha":"sample"},"revoked_at":"2023-12-31T23:59:59.999-05:30","revoked_immediately":true,"status":"pending","subscription":{"id":"subscription_id_88"},"validity_days":-123456789}',
  });
  await client.licenses.retrieve("id");
  assert.deepEqual(requests, ["GET /api/v2/licenses/id"]);
});

test("licenses.retrieve_activation_code", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"activation_code":"sample"}',
  });
  await client.licenses.retrieveActivationCode("id");
  assert.deepEqual(requests, ["GET /api/v2/licenses/id/activation-code"]);
});

test("licenses.revoke", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"auto_issued":false,"created_at":"2024-03-15T10:30:45.123+02:00","customer":{"id":"customer_id_19","name":"sample"},"delivery":"offline","ephemeral_hours":-2147483648,"has_activation_code":true,"id":"license_id_13","instance_id":"sample","last_refreshed_at":"2023-12-31T23:59:59.999-05:30","metadata":{"alpha":"sample"},"revoked_at":"2023-12-31T23:59:59.999-05:30","revoked_immediately":true,"status":"pending","subscription":{"id":"subscription_id_88"},"validity_days":-123456789}',
  });
  await client.licenses.revoke("id", RevokeLicenseSerializer.parse(parseJson("{}")));
  assert.deepEqual(requests, ["POST /api/v2/licenses/id/revoke"]);
});

test("licenses.sign_offline", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"license":{"auto_issued":false,"created_at":"2023-12-31T23:59:59.999-05:30","customer":{"id":"customer_id_41","name":"sample"},"delivery":"online","ephemeral_hours":-2147483648,"has_activation_code":true,"id":"license_id_78","instance_id":"sample","last_refreshed_at":"2023-12-31T23:59:59.999-05:30","metadata":{"alpha":"sample"},"revoked_at":"2023-12-31T23:59:59.999-05:30","revoked_immediately":false,"status":"revoked","subscription":{"id":"subscription_id_8"},"validity_days":-123456789},"offline_license":"sample"}',
  });
  await client.licenses.signOffline(
    "id",
    SignOfflineLicenseSerializer.parse(parseJson("{}"))
  );
  assert.deepEqual(requests, ["POST /api/v2/licenses/id/sign-offline"]);
});

test("licenses.list_signing_keys", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"endpoints":{"activate_url":"sample","events_url":"sample","jwks_url":"sample","refresh_url":"sample"},"keys":[{"created_at":"2023-12-31T23:59:59.999-05:30","kid":"sample","public_key_pem":"sample","retired_at":"2024-03-15T10:30:45.123+02:00","status":"active"}]}',
  });
  await client.licenses.listSigningKeys();
  assert.deepEqual(requests, ["GET /api/v2/licensing/signing-keys"]);
});
