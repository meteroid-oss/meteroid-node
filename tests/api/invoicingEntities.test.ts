// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import { mock } from "./mock.js";

test("invoicing_entities.list", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"data":[{"accounting_currency":"sample","address":{},"country":"country_code_2","default":true,"id":"invoicing_entity_id_67","legal_name":"sample","net_terms":-123456789}],"has_more":true,"next_cursor":"sample"}',
  });
  await client.invoicingEntities.list();
  assert.deepEqual(requests, ["GET /api/v2/invoicing-entities"]);
});

test("invoicing_entities.retrieve", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"accounting_currency":"sample","address":{},"country":"country_code_79","default":true,"id":"invoicing_entity_id_47","legal_name":"sample","net_terms":123456789}',
  });
  await client.invoicingEntities.retrieve("id");
  assert.deepEqual(requests, ["GET /api/v2/invoicing-entities/id"]);
});
