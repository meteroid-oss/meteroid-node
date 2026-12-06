// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  parseJson,
  UpdateInvoiceSerializer,
  MarkPaidSerializer,
} from "../../src/index.js";
import { mock } from "./mock.js";

test("invoices.list", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"data":[{"amount_due":-9007199254740993,"amount_paid":-9007199254740993,"applied_credits":9007199254740993,"carried_balance":9007199254740993,"coupons":[{"amount":-9007199254740993,"name":"sample"}],"created_at":"2023-12-31T23:59:59.999-05:30","currency":"sample","custom_properties":{"alpha":{"key":"value","count":3,"ratio":0.5,"flags":[true,false],"nested":{"ok":true}}},"customer":{"id":"customer_id_82","name":"sample"},"customer_details":{"id":"customer_id_42","name":"sample"},"discount":-9007199254740993,"files":{"pdf":true,"xml":false},"id":"invoice_id_92","invoice_date":"1999-12-31","net_terms":-123456789,"payment_status":"paid","period_start":"2024-02-29","promotional_credits":9007199254740993,"status":"finalized","subtotal":-9007199254740993,"tax":9007199254740993,"tax_inclusive":false,"taxes":[{"amount":9007199254740993,"name":"sample","rate":"-0.000123","taxable_amount":-9007199254740993}],"total":9007199254740993,"type":"adjustment","updated_at":"2024-03-15T10:30:45.123+02:00"}],"has_more":true,"next_cursor":"sample"}',
  });
  await client.invoices.list();
  assert.deepEqual(requests, ["GET /api/v2/invoices"]);
});

test("invoices.retrieve", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"amount_due":-9007199254740993,"amount_paid":9007199254740993,"applied_credits":-9007199254740993,"carried_balance":9007199254740993,"coupons":[{"amount":9007199254740993,"name":"sample"}],"created_at":"2023-12-31T23:59:59.999-05:30","currency":"sample","custom_properties":{"alpha":{"key":"value","count":3,"ratio":0.5,"flags":[true,false],"nested":{"ok":true}}},"customer":{"id":"customer_id_38","name":"sample"},"customer_details":{"id":"customer_id_89","name":"sample"},"discount":-9007199254740993,"files":{"pdf":true,"xml":false},"id":"invoice_id_84","invoice_date":"1999-12-31","net_terms":-123456789,"payment_status":"processing","period_start":"1999-12-31","promotional_credits":-9007199254740993,"status":"uncollectible","subtotal":-9007199254740993,"tax":-9007199254740993,"tax_inclusive":false,"taxes":[{"amount":9007199254740993,"name":"sample","rate":"12345.6789","taxable_amount":9007199254740993}],"total":9007199254740993,"type":"adjustment","updated_at":"2024-03-15T10:30:45.123+02:00"}',
  });
  await client.invoices.retrieve("id");
  assert.deepEqual(requests, ["GET /api/v2/invoices/id"]);
});

test("invoices.update", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"amount_due":-9007199254740993,"amount_paid":9007199254740993,"applied_credits":-9007199254740993,"carried_balance":9007199254740993,"coupons":[{"amount":9007199254740993,"name":"sample"}],"created_at":"2023-12-31T23:59:59.999-05:30","currency":"sample","custom_properties":{"alpha":{"key":"value","count":3,"ratio":0.5,"flags":[true,false],"nested":{"ok":true}}},"customer":{"id":"customer_id_38","name":"sample"},"customer_details":{"id":"customer_id_89","name":"sample"},"discount":-9007199254740993,"files":{"pdf":true,"xml":false},"id":"invoice_id_84","invoice_date":"1999-12-31","net_terms":-123456789,"payment_status":"processing","period_start":"1999-12-31","promotional_credits":-9007199254740993,"status":"uncollectible","subtotal":-9007199254740993,"tax":-9007199254740993,"tax_inclusive":false,"taxes":[{"amount":9007199254740993,"name":"sample","rate":"12345.6789","taxable_amount":9007199254740993}],"total":9007199254740993,"type":"adjustment","updated_at":"2024-03-15T10:30:45.123+02:00"}',
  });
  await client.invoices.update("id", UpdateInvoiceSerializer.parse(parseJson("{}")));
  assert.deepEqual(requests, ["PATCH /api/v2/invoices/id"]);
});

test("invoices.finalize", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"amount_due":-9007199254740993,"amount_paid":9007199254740993,"applied_credits":-9007199254740993,"carried_balance":9007199254740993,"coupons":[{"amount":9007199254740993,"name":"sample"}],"created_at":"2023-12-31T23:59:59.999-05:30","currency":"sample","custom_properties":{"alpha":{"key":"value","count":3,"ratio":0.5,"flags":[true,false],"nested":{"ok":true}}},"customer":{"id":"customer_id_38","name":"sample"},"customer_details":{"id":"customer_id_89","name":"sample"},"discount":-9007199254740993,"files":{"pdf":true,"xml":false},"id":"invoice_id_84","invoice_date":"1999-12-31","net_terms":-123456789,"payment_status":"processing","period_start":"1999-12-31","promotional_credits":-9007199254740993,"status":"uncollectible","subtotal":-9007199254740993,"tax":-9007199254740993,"tax_inclusive":false,"taxes":[{"amount":9007199254740993,"name":"sample","rate":"12345.6789","taxable_amount":9007199254740993}],"total":9007199254740993,"type":"adjustment","updated_at":"2024-03-15T10:30:45.123+02:00"}',
  });
  await client.invoices.finalize("id");
  assert.deepEqual(requests, ["POST /api/v2/invoices/id/finalize"]);
});

test("invoices.mark_paid", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"amount_due":-9007199254740993,"amount_paid":9007199254740993,"applied_credits":-9007199254740993,"carried_balance":9007199254740993,"coupons":[{"amount":9007199254740993,"name":"sample"}],"created_at":"2023-12-31T23:59:59.999-05:30","currency":"sample","custom_properties":{"alpha":{"key":"value","count":3,"ratio":0.5,"flags":[true,false],"nested":{"ok":true}}},"customer":{"id":"customer_id_38","name":"sample"},"customer_details":{"id":"customer_id_89","name":"sample"},"discount":-9007199254740993,"files":{"pdf":true,"xml":false},"id":"invoice_id_84","invoice_date":"1999-12-31","net_terms":-123456789,"payment_status":"processing","period_start":"1999-12-31","promotional_credits":-9007199254740993,"status":"uncollectible","subtotal":-9007199254740993,"tax":-9007199254740993,"tax_inclusive":false,"taxes":[{"amount":9007199254740993,"name":"sample","rate":"12345.6789","taxable_amount":9007199254740993}],"total":9007199254740993,"type":"adjustment","updated_at":"2024-03-15T10:30:45.123+02:00"}',
  });
  await client.invoices.markPaid("id", MarkPaidSerializer.parse(parseJson("{}")));
  assert.deepEqual(requests, ["POST /api/v2/invoices/id/mark-paid"]);
});

test("invoices.mark_uncollectible", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"amount_due":-9007199254740993,"amount_paid":9007199254740993,"applied_credits":-9007199254740993,"carried_balance":9007199254740993,"coupons":[{"amount":9007199254740993,"name":"sample"}],"created_at":"2023-12-31T23:59:59.999-05:30","currency":"sample","custom_properties":{"alpha":{"key":"value","count":3,"ratio":0.5,"flags":[true,false],"nested":{"ok":true}}},"customer":{"id":"customer_id_38","name":"sample"},"customer_details":{"id":"customer_id_89","name":"sample"},"discount":-9007199254740993,"files":{"pdf":true,"xml":false},"id":"invoice_id_84","invoice_date":"1999-12-31","net_terms":-123456789,"payment_status":"processing","period_start":"1999-12-31","promotional_credits":-9007199254740993,"status":"uncollectible","subtotal":-9007199254740993,"tax":-9007199254740993,"tax_inclusive":false,"taxes":[{"amount":9007199254740993,"name":"sample","rate":"12345.6789","taxable_amount":9007199254740993}],"total":9007199254740993,"type":"adjustment","updated_at":"2024-03-15T10:30:45.123+02:00"}',
  });
  await client.invoices.markUncollectible("id");
  assert.deepEqual(requests, ["POST /api/v2/invoices/id/mark-uncollectible"]);
});

test("invoices.create_payment_link", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"url":"sample"}',
  });
  await client.invoices.createPaymentLink("id");
  assert.deepEqual(requests, ["POST /api/v2/invoices/id/payment-link"]);
});

test("invoices.download_pdf", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/octet-stream",
    body: "sample",
  });
  assert.equal(await (await client.invoices.downloadPdf("id")).text(), "sample");
  assert.deepEqual(requests, ["GET /api/v2/invoices/id/pdf"]);
});

test("invoices.refresh", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"amount_due":-9007199254740993,"amount_paid":9007199254740993,"applied_credits":-9007199254740993,"carried_balance":9007199254740993,"coupons":[{"amount":9007199254740993,"name":"sample"}],"created_at":"2023-12-31T23:59:59.999-05:30","currency":"sample","custom_properties":{"alpha":{"key":"value","count":3,"ratio":0.5,"flags":[true,false],"nested":{"ok":true}}},"customer":{"id":"customer_id_38","name":"sample"},"customer_details":{"id":"customer_id_89","name":"sample"},"discount":-9007199254740993,"files":{"pdf":true,"xml":false},"id":"invoice_id_84","invoice_date":"1999-12-31","net_terms":-123456789,"payment_status":"processing","period_start":"1999-12-31","promotional_credits":-9007199254740993,"status":"uncollectible","subtotal":-9007199254740993,"tax":-9007199254740993,"tax_inclusive":false,"taxes":[{"amount":9007199254740993,"name":"sample","rate":"12345.6789","taxable_amount":9007199254740993}],"total":9007199254740993,"type":"adjustment","updated_at":"2024-03-15T10:30:45.123+02:00"}',
  });
  await client.invoices.refresh("id");
  assert.deepEqual(requests, ["POST /api/v2/invoices/id/refresh"]);
});

test("invoices.void", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"amount_due":-9007199254740993,"amount_paid":9007199254740993,"applied_credits":-9007199254740993,"carried_balance":9007199254740993,"coupons":[{"amount":9007199254740993,"name":"sample"}],"created_at":"2023-12-31T23:59:59.999-05:30","currency":"sample","custom_properties":{"alpha":{"key":"value","count":3,"ratio":0.5,"flags":[true,false],"nested":{"ok":true}}},"customer":{"id":"customer_id_38","name":"sample"},"customer_details":{"id":"customer_id_89","name":"sample"},"discount":-9007199254740993,"files":{"pdf":true,"xml":false},"id":"invoice_id_84","invoice_date":"1999-12-31","net_terms":-123456789,"payment_status":"processing","period_start":"1999-12-31","promotional_credits":-9007199254740993,"status":"uncollectible","subtotal":-9007199254740993,"tax":-9007199254740993,"tax_inclusive":false,"taxes":[{"amount":9007199254740993,"name":"sample","rate":"12345.6789","taxable_amount":9007199254740993}],"total":9007199254740993,"type":"adjustment","updated_at":"2024-03-15T10:30:45.123+02:00"}',
  });
  await client.invoices.void("id");
  assert.deepEqual(requests, ["POST /api/v2/invoices/id/void"]);
});

test("invoices.download_xml", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/octet-stream",
    body: "sample",
  });
  assert.equal(await (await client.invoices.downloadXml("id")).text(), "sample");
  assert.deepEqual(requests, ["GET /api/v2/invoices/id/xml"]);
});
