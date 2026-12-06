// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  parseJson,
  CreateQuoteSerializer,
  AcceptQuoteSerializer,
  CancelQuoteSerializer,
  DuplicateQuoteSerializer,
  SendQuoteSerializer,
} from "../../src/index.js";
import { mock } from "./mock.js";

test("quotes.list", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"data":[{"activation":"manual","approval":"approved","create_subscription_on_acceptance":false,"created_at":"2023-12-31T23:59:59.999-05:30","currency":"sample","custom_properties":{"alpha":{"key":"value","count":3,"ratio":0.5,"flags":[true,false],"nested":{"ok":true}}},"customer":{"id":"customer_id_8","name":"sample"},"customer_actions":{},"id":"quote_id_3","invoicing":{"auto_finalize":false,"charge_automatically":false,"net_terms":2147483647},"number":"sample","plan":{"code":"sample","id":"plan_id_67"},"sections":[{"body":"sample","title":"sample"}],"signers":{},"status":"pending","updated_at":"2023-12-31T23:59:59.999-05:30"}],"has_more":true,"next_cursor":"sample"}',
  });
  await client.quotes.list();
  assert.deepEqual(requests, ["GET /api/v2/quotes"]);
});

test("quotes.create", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"activation":"on_start","approval":"not_required","create_subscription_on_acceptance":true,"created_at":"2023-12-31T23:59:59.999-05:30","currency":"sample","custom_properties":{"alpha":{"key":"value","count":3,"ratio":0.5,"flags":[true,false],"nested":{"ok":true}}},"customer":{"id":"customer_id_88","name":"sample"},"customer_actions":{},"id":"quote_id_79","invoicing":{"auto_finalize":true,"charge_automatically":true,"net_terms":2147483647},"number":"sample","plan":{"code":"sample","id":"plan_id_57"},"sections":[{"body":"sample","title":"sample"}],"signers":{},"status":"cancelled","updated_at":"2024-03-15T10:30:45.123+02:00"}',
  });
  await client.quotes.create(
    CreateQuoteSerializer.parse(parseJson('{"customer":"sample","plan":"sample"}'))
  );
  assert.deepEqual(requests, ["POST /api/v2/quotes"]);
});

test("quotes.retrieve", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"activation":"on_start","approval":"not_required","create_subscription_on_acceptance":true,"created_at":"2023-12-31T23:59:59.999-05:30","currency":"sample","custom_properties":{"alpha":{"key":"value","count":3,"ratio":0.5,"flags":[true,false],"nested":{"ok":true}}},"customer":{"id":"customer_id_88","name":"sample"},"customer_actions":{},"id":"quote_id_79","invoicing":{"auto_finalize":true,"charge_automatically":true,"net_terms":2147483647},"number":"sample","plan":{"code":"sample","id":"plan_id_57"},"sections":[{"body":"sample","title":"sample"}],"signers":{},"status":"cancelled","updated_at":"2024-03-15T10:30:45.123+02:00"}',
  });
  await client.quotes.retrieve("id");
  assert.deepEqual(requests, ["GET /api/v2/quotes/id"]);
});

test("quotes.update", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"activation":"on_start","approval":"not_required","create_subscription_on_acceptance":true,"created_at":"2023-12-31T23:59:59.999-05:30","currency":"sample","custom_properties":{"alpha":{"key":"value","count":3,"ratio":0.5,"flags":[true,false],"nested":{"ok":true}}},"customer":{"id":"customer_id_88","name":"sample"},"customer_actions":{},"id":"quote_id_79","invoicing":{"auto_finalize":true,"charge_automatically":true,"net_terms":2147483647},"number":"sample","plan":{"code":"sample","id":"plan_id_57"},"sections":[{"body":"sample","title":"sample"}],"signers":{},"status":"cancelled","updated_at":"2024-03-15T10:30:45.123+02:00"}',
  });
  await client.quotes.update(
    "id",
    CreateQuoteSerializer.parse(parseJson('{"customer":"sample","plan":"sample"}'))
  );
  assert.deepEqual(requests, ["PUT /api/v2/quotes/id"]);
});

test("quotes.accept", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"activation":"on_start","approval":"not_required","create_subscription_on_acceptance":true,"created_at":"2023-12-31T23:59:59.999-05:30","currency":"sample","custom_properties":{"alpha":{"key":"value","count":3,"ratio":0.5,"flags":[true,false],"nested":{"ok":true}}},"customer":{"id":"customer_id_88","name":"sample"},"customer_actions":{},"id":"quote_id_79","invoicing":{"auto_finalize":true,"charge_automatically":true,"net_terms":2147483647},"number":"sample","plan":{"code":"sample","id":"plan_id_57"},"sections":[{"body":"sample","title":"sample"}],"signers":{},"status":"cancelled","updated_at":"2024-03-15T10:30:45.123+02:00"}',
  });
  await client.quotes.accept(
    "id",
    AcceptQuoteSerializer.parse(
      parseJson('{"email":"alice@example.com","name":"sample"}')
    )
  );
  assert.deepEqual(requests, ["POST /api/v2/quotes/id/accept"]);
});

test("quotes.cancel", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"activation":"on_start","approval":"not_required","create_subscription_on_acceptance":true,"created_at":"2023-12-31T23:59:59.999-05:30","currency":"sample","custom_properties":{"alpha":{"key":"value","count":3,"ratio":0.5,"flags":[true,false],"nested":{"ok":true}}},"customer":{"id":"customer_id_88","name":"sample"},"customer_actions":{},"id":"quote_id_79","invoicing":{"auto_finalize":true,"charge_automatically":true,"net_terms":2147483647},"number":"sample","plan":{"code":"sample","id":"plan_id_57"},"sections":[{"body":"sample","title":"sample"}],"signers":{},"status":"cancelled","updated_at":"2024-03-15T10:30:45.123+02:00"}',
  });
  await client.quotes.cancel("id", CancelQuoteSerializer.parse(parseJson("{}")));
  assert.deepEqual(requests, ["POST /api/v2/quotes/id/cancel"]);
});

test("quotes.convert", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"activation":"on_start","approval":"not_required","create_subscription_on_acceptance":true,"created_at":"2023-12-31T23:59:59.999-05:30","currency":"sample","custom_properties":{"alpha":{"key":"value","count":3,"ratio":0.5,"flags":[true,false],"nested":{"ok":true}}},"customer":{"id":"customer_id_88","name":"sample"},"customer_actions":{},"id":"quote_id_79","invoicing":{"auto_finalize":true,"charge_automatically":true,"net_terms":2147483647},"number":"sample","plan":{"code":"sample","id":"plan_id_57"},"sections":[{"body":"sample","title":"sample"}],"signers":{},"status":"cancelled","updated_at":"2024-03-15T10:30:45.123+02:00"}',
  });
  await client.quotes.convert("id");
  assert.deepEqual(requests, ["POST /api/v2/quotes/id/convert"]);
});

test("quotes.duplicate", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"activation":"on_start","approval":"not_required","create_subscription_on_acceptance":true,"created_at":"2023-12-31T23:59:59.999-05:30","currency":"sample","custom_properties":{"alpha":{"key":"value","count":3,"ratio":0.5,"flags":[true,false],"nested":{"ok":true}}},"customer":{"id":"customer_id_88","name":"sample"},"customer_actions":{},"id":"quote_id_79","invoicing":{"auto_finalize":true,"charge_automatically":true,"net_terms":2147483647},"number":"sample","plan":{"code":"sample","id":"plan_id_57"},"sections":[{"body":"sample","title":"sample"}],"signers":{},"status":"cancelled","updated_at":"2024-03-15T10:30:45.123+02:00"}',
  });
  await client.quotes.duplicate("id", DuplicateQuoteSerializer.parse(parseJson("{}")));
  assert.deepEqual(requests, ["POST /api/v2/quotes/id/duplicate"]);
});

test("quotes.send", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"quote":{"activation":"manual","approval":"approved","create_subscription_on_acceptance":false,"created_at":"2023-12-31T23:59:59.999-05:30","currency":"sample","custom_properties":{"alpha":{"key":"value","count":3,"ratio":0.5,"flags":[true,false],"nested":{"ok":true}}},"customer":{"id":"customer_id_8","name":"sample"},"customer_actions":{},"id":"quote_id_3","invoicing":{"auto_finalize":false,"charge_automatically":false,"net_terms":2147483647},"number":"sample","plan":{"code":"sample","id":"plan_id_67"},"sections":[{"body":"sample","title":"sample"}],"signers":{},"status":"pending","updated_at":"2023-12-31T23:59:59.999-05:30"},"signing_links":[{"email":"alice@example.com","name":"sample","role":"countersigner","url":"sample"}]}',
  });
  await client.quotes.send("id", SendQuoteSerializer.parse(parseJson("{}")));
  assert.deepEqual(requests, ["POST /api/v2/quotes/id/send"]);
});
