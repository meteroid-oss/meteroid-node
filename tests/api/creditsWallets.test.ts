// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import { parseJson, UpdateWalletSerializer } from "../../src/index.js";
import { mock } from "./mock.js";

test("credits.wallets.list", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"data":[{"credit_on_account":9007199254740993,"denies_at_zero":false,"low_balance_thresholds":[-9007199254740993],"subscription_credit":[{"credit_on_account":9007199254740993,"subscription":{"id":"subscription_id_80"}}],"upcoming_credit":-9007199254740993,"usage_at_zero":"follow_plan","usage_only_credit":-9007199254740993}]}',
  });
  await client.credits.wallets.list("id_or_external_id");
  assert.deepEqual(requests, ["GET /api/v2/customers/id_or_external_id/wallets"]);
});

test("credits.wallets.check", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"allowed":false,"as_of":"2024-03-15T10:30:45.123+02:00","balance":-9007199254740993,"denies_at_zero":false,"exhausted":true,"lag_ms":-9007199254740993}',
  });
  await client.credits.wallets.check("id_or_external_id");
  assert.deepEqual(requests, ["GET /api/v2/customers/id_or_external_id/wallets/check"]);
});

test("credits.wallets.retrieve", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"credit_on_account":9007199254740993,"denies_at_zero":true,"low_balance_thresholds":[-9007199254740993],"subscription_credit":[{"credit_on_account":-9007199254740993,"subscription":{"id":"subscription_id_62"}}],"upcoming_credit":-9007199254740993,"usage_at_zero":"follow_plan","usage_only_credit":-9007199254740993}',
  });
  await client.credits.wallets.retrieve("id_or_external_id", "wallet");
  assert.deepEqual(requests, ["GET /api/v2/customers/id_or_external_id/wallets/wallet"]);
});

test("credits.wallets.update", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"credit_on_account":9007199254740993,"denies_at_zero":true,"low_balance_thresholds":[-9007199254740993],"subscription_credit":[{"credit_on_account":-9007199254740993,"subscription":{"id":"subscription_id_62"}}],"upcoming_credit":-9007199254740993,"usage_at_zero":"follow_plan","usage_only_credit":-9007199254740993}',
  });
  await client.credits.wallets.update(
    "id_or_external_id",
    "wallet",
    UpdateWalletSerializer.parse(parseJson("{}"))
  );
  assert.deepEqual(requests, [
    "PATCH /api/v2/customers/id_or_external_id/wallets/wallet",
  ]);
});
