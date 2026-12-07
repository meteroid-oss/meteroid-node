// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  parseJson,
  CreateCreditUnitSerializer,
  UpdateCreditUnitSerializer,
} from "../../src/index.js";
import { mock } from "./mock.js";

test("credit_units.list", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"data":[{"archived":false,"code":"sample","created_at":"2024-03-15T10:30:45.123+02:00","id":"credit_unit_id_90","name":"sample","plural_name":"sample","precision":2147483647,"prices":{"alpha":"-0.000123"},"updated_at":"2023-12-31T23:59:59.999-05:30"}],"has_more":true,"next_cursor":"sample"}',
  });
  await client.creditUnits.list();
  assert.deepEqual(requests, ["GET /api/v2/credit-units"]);
});

test("credit_units.create", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"code":"sample","created_at":"2023-12-31T23:59:59.999-05:30","id":"credit_unit_id_44","name":"sample","plural_name":"sample","precision":-123456789,"prices":{"alpha":"12345.6789"},"updated_at":"2023-12-31T23:59:59.999-05:30"}',
  });
  await client.creditUnits.create(
    CreateCreditUnitSerializer.parse(
      parseJson(
        '{"code":"sample","name":"sample","plural_name":"sample","precision":123456789}'
      )
    )
  );
  assert.deepEqual(requests, ["POST /api/v2/credit-units"]);
});

test("credit_units.retrieve", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"code":"sample","created_at":"2023-12-31T23:59:59.999-05:30","id":"credit_unit_id_44","name":"sample","plural_name":"sample","precision":-123456789,"prices":{"alpha":"12345.6789"},"updated_at":"2023-12-31T23:59:59.999-05:30"}',
  });
  await client.creditUnits.retrieve("id_or_code");
  assert.deepEqual(requests, ["GET /api/v2/credit-units/id_or_code"]);
});

test("credit_units.update", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"code":"sample","created_at":"2023-12-31T23:59:59.999-05:30","id":"credit_unit_id_44","name":"sample","plural_name":"sample","precision":-123456789,"prices":{"alpha":"12345.6789"},"updated_at":"2023-12-31T23:59:59.999-05:30"}',
  });
  await client.creditUnits.update(
    "id_or_code",
    UpdateCreditUnitSerializer.parse(parseJson("{}"))
  );
  assert.deepEqual(requests, ["PATCH /api/v2/credit-units/id_or_code"]);
});

test("credit_units.archive", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"code":"sample","created_at":"2023-12-31T23:59:59.999-05:30","id":"credit_unit_id_44","name":"sample","plural_name":"sample","precision":-123456789,"prices":{"alpha":"12345.6789"},"updated_at":"2023-12-31T23:59:59.999-05:30"}',
  });
  await client.creditUnits.archive("id_or_code");
  assert.deepEqual(requests, ["POST /api/v2/credit-units/id_or_code/archive"]);
});

test("credit_units.unarchive", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":false,"code":"sample","created_at":"2023-12-31T23:59:59.999-05:30","id":"credit_unit_id_44","name":"sample","plural_name":"sample","precision":-123456789,"prices":{"alpha":"12345.6789"},"updated_at":"2023-12-31T23:59:59.999-05:30"}',
  });
  await client.creditUnits.unarchive("id_or_code");
  assert.deepEqual(requests, ["POST /api/v2/credit-units/id_or_code/unarchive"]);
});
