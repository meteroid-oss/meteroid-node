// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  parseJson,
  CreateCustomerSerializer,
  UpdateCustomerSerializer,
  PaymentMethodSetupInputSerializer,
  CreatePortalTokenSerializer,
} from "../../src/index.js";
import { mock } from "./mock.js";

test("customers.list", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"data":[{"archived":false,"created_at":"2023-12-31T23:59:59.999-05:30","custom_properties":{"alpha":{"key":"value","count":3,"ratio":0.5,"flags":[true,false],"nested":{"ok":true}}},"id":"customer_id_39","invoicing":{"emails":["sample"],"entity":"invoicing_entity_id_40","preferred_locales":["sample"]},"name":"sample","tax":{"custom_rates":[{"name":"sample","rate":"-0.000123","tax_code":"sample"}],"status":"reverse_charge"},"type":"individual","updated_at":"2023-12-31T23:59:59.999-05:30"}],"has_more":true,"next_cursor":"sample"}',
  });
  await client.customers.list();
  assert.deepEqual(requests, ["GET /api/v2/customers"]);
});

test("customers.create", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":true,"created_at":"2023-12-31T23:59:59.999-05:30","custom_properties":{"alpha":{"key":"value","count":3,"ratio":0.5,"flags":[true,false],"nested":{"ok":true}}},"id":"customer_id_1","invoicing":{"emails":["sample"],"entity":"invoicing_entity_id_44","preferred_locales":["sample"]},"name":"sample","tax":{"custom_rates":[{"name":"sample","rate":"12345.6789","tax_code":"sample"}],"status":"exempt"},"type":"company","updated_at":"2024-03-15T10:30:45.123+02:00"}',
  });
  await client.customers.create(CreateCustomerSerializer.parse(parseJson("{}")));
  assert.deepEqual(requests, ["POST /api/v2/customers"]);
});

test("customers.retrieve", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":true,"created_at":"2023-12-31T23:59:59.999-05:30","custom_properties":{"alpha":{"key":"value","count":3,"ratio":0.5,"flags":[true,false],"nested":{"ok":true}}},"id":"customer_id_1","invoicing":{"emails":["sample"],"entity":"invoicing_entity_id_44","preferred_locales":["sample"]},"name":"sample","tax":{"custom_rates":[{"name":"sample","rate":"12345.6789","tax_code":"sample"}],"status":"exempt"},"type":"company","updated_at":"2024-03-15T10:30:45.123+02:00"}',
  });
  await client.customers.retrieve("id_or_external_id");
  assert.deepEqual(requests, ["GET /api/v2/customers/id_or_external_id"]);
});

test("customers.update", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":true,"created_at":"2023-12-31T23:59:59.999-05:30","custom_properties":{"alpha":{"key":"value","count":3,"ratio":0.5,"flags":[true,false],"nested":{"ok":true}}},"id":"customer_id_1","invoicing":{"emails":["sample"],"entity":"invoicing_entity_id_44","preferred_locales":["sample"]},"name":"sample","tax":{"custom_rates":[{"name":"sample","rate":"12345.6789","tax_code":"sample"}],"status":"exempt"},"type":"company","updated_at":"2024-03-15T10:30:45.123+02:00"}',
  });
  await client.customers.update(
    "id_or_external_id",
    UpdateCustomerSerializer.parse(parseJson("{}"))
  );
  assert.deepEqual(requests, ["PATCH /api/v2/customers/id_or_external_id"]);
});

test("customers.archive", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":true,"created_at":"2023-12-31T23:59:59.999-05:30","custom_properties":{"alpha":{"key":"value","count":3,"ratio":0.5,"flags":[true,false],"nested":{"ok":true}}},"id":"customer_id_1","invoicing":{"emails":["sample"],"entity":"invoicing_entity_id_44","preferred_locales":["sample"]},"name":"sample","tax":{"custom_rates":[{"name":"sample","rate":"12345.6789","tax_code":"sample"}],"status":"exempt"},"type":"company","updated_at":"2024-03-15T10:30:45.123+02:00"}',
  });
  await client.customers.archive("id_or_external_id");
  assert.deepEqual(requests, ["POST /api/v2/customers/id_or_external_id/archive"]);
});

test("customers.list_payment_method_options", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"data":[{"available":false,"type":"direct_debit"}]}',
  });
  await client.customers.listPaymentMethodOptions("id_or_external_id");
  assert.deepEqual(requests, [
    "GET /api/v2/customers/id_or_external_id/payment-method-options",
  ]);
});

test("customers.create_payment_method_setup", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"type":"direct_debit","url":"sample"}',
  });
  await client.customers.createPaymentMethodSetup(
    "id_or_external_id",
    PaymentMethodSetupInputSerializer.parse(
      parseJson('{"return_url":"sample","type":"card"}')
    )
  );
  assert.deepEqual(requests, [
    "POST /api/v2/customers/id_or_external_id/payment-method-setups",
  ]);
});

test("customers.create_portal_token", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"api_url":"sample","expires_at":"2024-03-15T10:30:45.123+02:00","token":"sample","url":"sample"}',
  });
  await client.customers.createPortalToken(
    "id_or_external_id",
    CreatePortalTokenSerializer.parse(parseJson("{}"))
  );
  assert.deepEqual(requests, ["POST /api/v2/customers/id_or_external_id/portal-token"]);
});

test("customers.unarchive", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"archived":true,"created_at":"2023-12-31T23:59:59.999-05:30","custom_properties":{"alpha":{"key":"value","count":3,"ratio":0.5,"flags":[true,false],"nested":{"ok":true}}},"id":"customer_id_1","invoicing":{"emails":["sample"],"entity":"invoicing_entity_id_44","preferred_locales":["sample"]},"name":"sample","tax":{"custom_rates":[{"name":"sample","rate":"12345.6789","tax_code":"sample"}],"status":"exempt"},"type":"company","updated_at":"2024-03-15T10:30:45.123+02:00"}',
  });
  await client.customers.unarchive("id_or_external_id");
  assert.deepEqual(requests, ["POST /api/v2/customers/id_or_external_id/unarchive"]);
});
