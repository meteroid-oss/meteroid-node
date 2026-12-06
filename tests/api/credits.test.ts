// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import { mock } from "./mock.js";

test("credits.list_ledger", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"data":[{"amount":-9007199254740993,"applies_to":"usage","balance_after":9007199254740993,"effective_at":"2023-12-31T23:59:59.999-05:30","grant":"credit_grant_id_67","id":"ledger_entry_id_39","reason":"sample","recorded_at":"2023-12-31T23:59:59.999-05:30","sequence":9007199254740993,"type":"credit"}],"has_more":true,"next_cursor":"sample"}',
  });
  await client.credits.listLedger("id_or_external_id");
  assert.deepEqual(requests, ["GET /api/v2/customers/id_or_external_id/credit-ledger"]);
});
