// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  parseJson,
  CreateConnectedAccountSerializer,
  CreateOnboardingLinkSerializer,
} from "../../src/index.js";
import { mock } from "./mock.js";

test("connected_accounts.list", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"data":[{"connected_organization":"organization_id_9","connected_tenant":"tenant_id_39","created_at":"2024-03-15T10:30:45.123+02:00","id":"connected_account_id_90","invitation":{"country":"country_code_95","email":"alice@example.com","organization_name":"sample"},"metadata":{"alpha":{"key":"value","count":3,"ratio":0.5,"flags":[true,false],"nested":{"ok":true}}},"onboarding_completed_at":"2024-03-15T10:30:45.123+02:00","onboarding_mode":"full","platform_customer":{"id":"customer_id_12","name":"sample"},"revoked_at":"2023-12-31T23:59:59.999-05:30","status":"suspended","type":"express"}],"has_more":true,"next_cursor":"sample"}',
  });
  await client.connectedAccounts.list();
  assert.deepEqual(requests, ["GET /api/v2/connected-accounts"]);
});

test("connected_accounts.create", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"connected_organization":"organization_id_9","connected_tenant":"tenant_id_39","created_at":"2024-03-15T10:30:45.123+02:00","id":"connected_account_id_90","invitation":{"country":"country_code_95","email":"alice@example.com","organization_name":"sample"},"metadata":{"alpha":{"key":"value","count":3,"ratio":0.5,"flags":[true,false],"nested":{"ok":true}}},"onboarding_completed_at":"2024-03-15T10:30:45.123+02:00","onboarding_mode":"full","platform_customer":{"id":"customer_id_12","name":"sample"},"revoked_at":"2023-12-31T23:59:59.999-05:30","status":"suspended","type":"express","onboarding_link":{"expires_at":"2023-12-31T23:59:59.999-05:30","url":"sample"}}',
  });
  await client.connectedAccounts.create(
    CreateConnectedAccountSerializer.parse(parseJson("{}"))
  );
  assert.deepEqual(requests, ["POST /api/v2/connected-accounts"]);
});

test("connected_accounts.retrieve", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"connected_organization":"organization_id_35","connected_tenant":"tenant_id_0","created_at":"2023-12-31T23:59:59.999-05:30","id":"connected_account_id_44","invitation":{"country":"country_code_78","email":"alice@example.com","organization_name":"sample"},"metadata":{"alpha":{"key":"value","count":3,"ratio":0.5,"flags":[true,false],"nested":{"ok":true}}},"onboarding_completed_at":"2023-12-31T23:59:59.999-05:30","onboarding_mode":"express","platform_customer":{"id":"customer_id_5","name":"sample"},"revoked_at":"2024-03-15T10:30:45.123+02:00","status":"active","type":"standard"}',
  });
  await client.connectedAccounts.retrieve("id");
  assert.deepEqual(requests, ["GET /api/v2/connected-accounts/id"]);
});

test("connected_accounts.disconnect", async () => {
  const { client, requests } = mock({
    status: 204,
    contentType: null,
    body: "",
  });
  await client.connectedAccounts.disconnect("id");
  assert.deepEqual(requests, ["DELETE /api/v2/connected-accounts/id"]);
});

test("connected_accounts.create_onboarding_link", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"expires_at":"2023-12-31T23:59:59.999-05:30","url":"sample"}',
  });
  await client.connectedAccounts.createOnboardingLink(
    "id",
    CreateOnboardingLinkSerializer.parse(parseJson("{}"))
  );
  assert.deepEqual(requests, ["POST /api/v2/connected-accounts/id/onboarding-links"]);
});
