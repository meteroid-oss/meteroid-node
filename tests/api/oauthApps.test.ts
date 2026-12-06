// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import { parseJson, CreateOAuthAppSerializer } from "../../src/index.js";
import { mock } from "./mock.js";

test("oauth_apps.list", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"data":[{"active":false,"client_id":"sample","client_secret_hint":"sample","created_at":"2024-03-15T10:30:45.123+02:00","id":"o_auth_app_id_67","name":"sample","redirect_uris":["sample"],"scopes":["sample"],"updated_at":"2023-12-31T23:59:59.999-05:30"}],"has_more":true,"next_cursor":"sample"}',
  });
  await client.oauthApps.list();
  assert.deepEqual(requests, ["GET /api/v2/oauth-apps"]);
});

test("oauth_apps.create", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"active":false,"client_id":"sample","client_secret_hint":"sample","created_at":"2024-03-15T10:30:45.123+02:00","id":"o_auth_app_id_67","name":"sample","redirect_uris":["sample"],"scopes":["sample"],"updated_at":"2023-12-31T23:59:59.999-05:30","client_secret":"sample"}',
  });
  await client.oauthApps.create(CreateOAuthAppSerializer.parse(parseJson("{}")));
  assert.deepEqual(requests, ["POST /api/v2/oauth-apps"]);
});

test("oauth_apps.retrieve", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"active":false,"client_id":"sample","client_secret_hint":"sample","created_at":"2024-03-15T10:30:45.123+02:00","id":"o_auth_app_id_47","name":"sample","redirect_uris":["sample"],"scopes":["sample"],"updated_at":"2023-12-31T23:59:59.999-05:30"}',
  });
  await client.oauthApps.retrieve("id");
  assert.deepEqual(requests, ["GET /api/v2/oauth-apps/id"]);
});

test("oauth_apps.delete", async () => {
  const { client, requests } = mock({
    status: 204,
    contentType: null,
    body: "",
  });
  await client.oauthApps.delete("id");
  assert.deepEqual(requests, ["DELETE /api/v2/oauth-apps/id"]);
});

test("oauth_apps.rotate_secret", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"client_secret":"sample","client_secret_hint":"sample"}',
  });
  await client.oauthApps.rotateSecret("id");
  assert.deepEqual(requests, ["POST /api/v2/oauth-apps/id/rotate-secret"]);
});
