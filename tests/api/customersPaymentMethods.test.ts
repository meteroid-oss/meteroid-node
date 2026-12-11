// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import { mock } from "./mock.js";

test("customers.payment_methods.list", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"data":[{"created_at":"2024-03-15T10:30:45.123+02:00","default":true,"id":"customer_payment_method_id_67","label":"sample","type":"card","updated_at":"2023-12-31T23:59:59.999-05:30"}],"has_more":true,"next_cursor":"sample"}',
  });
  await client.customers.paymentMethods.list("id_or_external_id");
  assert.deepEqual(requests, ["GET /api/v2/customers/id_or_external_id/payment-methods"]);
});

test("customers.payment_methods.retrieve", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"created_at":"2023-12-31T23:59:59.999-05:30","default":true,"id":"customer_payment_method_id_47","label":"sample","type":"other","updated_at":"2024-03-15T10:30:45.123+02:00"}',
  });
  await client.customers.paymentMethods.retrieve("id_or_external_id", "id");
  assert.deepEqual(requests, [
    "GET /api/v2/customers/id_or_external_id/payment-methods/id",
  ]);
});

test("customers.payment_methods.delete", async () => {
  const { client, requests } = mock({
    status: 204,
    contentType: null,
    body: "",
  });
  await client.customers.paymentMethods.delete("id_or_external_id", "id");
  assert.deepEqual(requests, [
    "DELETE /api/v2/customers/id_or_external_id/payment-methods/id",
  ]);
});
