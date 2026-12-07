// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  parseJson,
  CreateRateCardSerializer,
  UpdateRateCardSerializer,
  SetRatesSerializer,
} from "../../src/index.js";
import { mock } from "./mock.js";

test("rate_cards.list", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"data":[{"archived":false,"code":"sample","created_at":"2024-03-15T10:30:45.123+02:00","denomination":"credit_unit","dimensions":["sample"],"id":"rate_card_id_78","metric":{"code":"sample","id":"billable_metric_id_67"},"name":"sample","on_unmatched":"ignore","unit_size":"-0.000123"}],"has_more":true,"next_cursor":"sample"}',
  });
  await client.rateCards.list();
  assert.deepEqual(requests, ["GET /api/v2/rate-cards"]);
});

test("rate_cards.create", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"code":"sample","created_at":"2024-03-15T10:30:45.123+02:00","denomination":"credit_unit","dimensions":["sample"],"id":"rate_card_id_78","metric":{"code":"sample","id":"billable_metric_id_67"},"name":"sample","on_unmatched":"ignore","unit_size":"-0.000123","at":"2024-02-29","rates":[{"effective_from":"1999-12-31","key":["sample"]}],"scheduled":[{"effective_from":"1999-12-31","key":["sample"]}]}',
  });
  await client.rateCards.create(
    CreateRateCardSerializer.parse(
      parseJson(
        '{"code":"sample","dimensions":["sample"],"metric":"sample","name":"sample"}'
      )
    )
  );
  assert.deepEqual(requests, ["POST /api/v2/rate-cards"]);
});

test("rate_cards.retrieve", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"code":"sample","created_at":"2024-03-15T10:30:45.123+02:00","denomination":"credit_unit","dimensions":["sample"],"id":"rate_card_id_78","metric":{"code":"sample","id":"billable_metric_id_67"},"name":"sample","on_unmatched":"ignore","unit_size":"-0.000123","at":"2024-02-29","rates":[{"effective_from":"1999-12-31","key":["sample"]}],"scheduled":[{"effective_from":"1999-12-31","key":["sample"]}]}',
  });
  await client.rateCards.retrieve("id_or_code");
  assert.deepEqual(requests, ["GET /api/v2/rate-cards/id_or_code"]);
});

test("rate_cards.update", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"code":"sample","created_at":"2024-03-15T10:30:45.123+02:00","denomination":"credit_unit","dimensions":["sample"],"id":"rate_card_id_78","metric":{"code":"sample","id":"billable_metric_id_67"},"name":"sample","on_unmatched":"ignore","unit_size":"-0.000123","at":"2024-02-29","rates":[{"effective_from":"1999-12-31","key":["sample"]}],"scheduled":[{"effective_from":"1999-12-31","key":["sample"]}]}',
  });
  await client.rateCards.update(
    "id_or_code",
    UpdateRateCardSerializer.parse(parseJson("{}"))
  );
  assert.deepEqual(requests, ["PATCH /api/v2/rate-cards/id_or_code"]);
});

test("rate_cards.archive", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"code":"sample","created_at":"2024-03-15T10:30:45.123+02:00","denomination":"credit_unit","dimensions":["sample"],"id":"rate_card_id_78","metric":{"code":"sample","id":"billable_metric_id_67"},"name":"sample","on_unmatched":"ignore","unit_size":"-0.000123","at":"2024-02-29","rates":[{"effective_from":"1999-12-31","key":["sample"]}],"scheduled":[{"effective_from":"1999-12-31","key":["sample"]}]}',
  });
  await client.rateCards.archive("id_or_code");
  assert.deepEqual(requests, ["POST /api/v2/rate-cards/id_or_code/archive"]);
});

test("rate_cards.list_changes", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"data":[{"actor":{"type":"user"},"id":"entity_activity_id_2","kind":"created","occurred_at":"2023-12-31T23:59:59.999-05:30"}],"has_more":true,"next_cursor":"sample"}',
  });
  await client.rateCards.listChanges("id_or_code");
  assert.deepEqual(requests, ["GET /api/v2/rate-cards/id_or_code/changes"]);
});

test("rate_cards.update_rates", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"inserted":-9007199254740993,"rate_card":{"archived":true,"code":"sample","created_at":"2023-12-31T23:59:59.999-05:30","denomination":"money","dimensions":["sample"],"id":"rate_card_id_33","metric":{"code":"sample","id":"billable_metric_id_85"},"name":"sample","on_unmatched":"hold","unit_size":"12345.6789","at":"1999-12-31","rates":[{"effective_from":"2024-02-29","key":["sample"]}],"scheduled":[{"effective_from":"1999-12-31","key":["sample"]}]},"removed":-9007199254740993,"replaced":9007199254740993,"unchanged":-9007199254740993}',
  });
  await client.rateCards.updateRates(
    "id_or_code",
    SetRatesSerializer.parse(parseJson("{}"))
  );
  assert.deepEqual(requests, ["PATCH /api/v2/rate-cards/id_or_code/rates"]);
});

test("rate_cards.unarchive", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"code":"sample","created_at":"2024-03-15T10:30:45.123+02:00","denomination":"credit_unit","dimensions":["sample"],"id":"rate_card_id_78","metric":{"code":"sample","id":"billable_metric_id_67"},"name":"sample","on_unmatched":"ignore","unit_size":"-0.000123","at":"2024-02-29","rates":[{"effective_from":"1999-12-31","key":["sample"]}],"scheduled":[{"effective_from":"1999-12-31","key":["sample"]}]}',
  });
  await client.rateCards.unarchive("id_or_code");
  assert.deepEqual(requests, ["POST /api/v2/rate-cards/id_or_code/unarchive"]);
});
