// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import { parseJson, UpdateCreditNoteSerializer } from "../../src/index.js";
import { mock } from "./mock.js";

test("credit_notes.list", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"data":[{"created_at":"2023-12-31T23:59:59.999-05:30","credited":-9007199254740993,"currency":"sample","custom_properties":{"alpha":{"key":"value","count":3,"ratio":0.5,"flags":[true,false],"nested":{"ok":true}}},"customer":{"id":"customer_id_40","name":"sample"},"customer_details":{"id":"customer_id_92","name":"sample"},"debt_cancelled":9007199254740993,"files":{"pdf":false,"xml":true},"id":"credit_note_id_39","invoice":{"id":"invoice_id_37","number":"sample"},"number":"sample","origin":"plan_change","refunded":-9007199254740993,"status":"finalized","subtotal":-9007199254740993,"tax":-9007199254740993,"taxes":[{"amount":-9007199254740993,"name":"sample","rate":"-0.000123","taxable_amount":9007199254740993}],"total":-9007199254740993,"type":"debt_cancellation"}],"has_more":true,"next_cursor":"sample"}',
  });
  await client.creditNotes.list();
  assert.deepEqual(requests, ["GET /api/v2/credit-notes"]);
});

test("credit_notes.retrieve", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"created_at":"2023-12-31T23:59:59.999-05:30","credited":9007199254740993,"currency":"sample","custom_properties":{"alpha":{"key":"value","count":3,"ratio":0.5,"flags":[true,false],"nested":{"ok":true}}},"customer":{"id":"customer_id_29","name":"sample"},"customer_details":{"id":"customer_id_2","name":"sample"},"debt_cancelled":-9007199254740993,"files":{"pdf":false,"xml":false},"id":"credit_note_id_1","invoice":{"id":"invoice_id_23","number":"sample"},"number":"sample","origin":"cancellation","refunded":9007199254740993,"status":"finalized","subtotal":-9007199254740993,"tax":9007199254740993,"taxes":[{"amount":9007199254740993,"name":"sample","rate":"12345.6789","taxable_amount":9007199254740993}],"total":-9007199254740993,"type":"debt_cancellation"}',
  });
  await client.creditNotes.retrieve("id");
  assert.deepEqual(requests, ["GET /api/v2/credit-notes/id"]);
});

test("credit_notes.update", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"created_at":"2023-12-31T23:59:59.999-05:30","credited":9007199254740993,"currency":"sample","custom_properties":{"alpha":{"key":"value","count":3,"ratio":0.5,"flags":[true,false],"nested":{"ok":true}}},"customer":{"id":"customer_id_29","name":"sample"},"customer_details":{"id":"customer_id_2","name":"sample"},"debt_cancelled":-9007199254740993,"files":{"pdf":false,"xml":false},"id":"credit_note_id_1","invoice":{"id":"invoice_id_23","number":"sample"},"number":"sample","origin":"cancellation","refunded":9007199254740993,"status":"finalized","subtotal":-9007199254740993,"tax":9007199254740993,"taxes":[{"amount":9007199254740993,"name":"sample","rate":"12345.6789","taxable_amount":9007199254740993}],"total":-9007199254740993,"type":"debt_cancellation"}',
  });
  await client.creditNotes.update(
    "id",
    UpdateCreditNoteSerializer.parse(parseJson("{}"))
  );
  assert.deepEqual(requests, ["PATCH /api/v2/credit-notes/id"]);
});

test("credit_notes.finalize", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"created_at":"2023-12-31T23:59:59.999-05:30","credited":9007199254740993,"currency":"sample","custom_properties":{"alpha":{"key":"value","count":3,"ratio":0.5,"flags":[true,false],"nested":{"ok":true}}},"customer":{"id":"customer_id_29","name":"sample"},"customer_details":{"id":"customer_id_2","name":"sample"},"debt_cancelled":-9007199254740993,"files":{"pdf":false,"xml":false},"id":"credit_note_id_1","invoice":{"id":"invoice_id_23","number":"sample"},"number":"sample","origin":"cancellation","refunded":9007199254740993,"status":"finalized","subtotal":-9007199254740993,"tax":9007199254740993,"taxes":[{"amount":9007199254740993,"name":"sample","rate":"12345.6789","taxable_amount":9007199254740993}],"total":-9007199254740993,"type":"debt_cancellation"}',
  });
  await client.creditNotes.finalize("id");
  assert.deepEqual(requests, ["POST /api/v2/credit-notes/id/finalize"]);
});

test("credit_notes.download_pdf", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/octet-stream",
    body: "sample",
  });
  assert.equal(await (await client.creditNotes.downloadPdf("id")).text(), "sample");
  assert.deepEqual(requests, ["GET /api/v2/credit-notes/id/pdf"]);
});

test("credit_notes.void", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"created_at":"2023-12-31T23:59:59.999-05:30","credited":9007199254740993,"currency":"sample","custom_properties":{"alpha":{"key":"value","count":3,"ratio":0.5,"flags":[true,false],"nested":{"ok":true}}},"customer":{"id":"customer_id_29","name":"sample"},"customer_details":{"id":"customer_id_2","name":"sample"},"debt_cancelled":-9007199254740993,"files":{"pdf":false,"xml":false},"id":"credit_note_id_1","invoice":{"id":"invoice_id_23","number":"sample"},"number":"sample","origin":"cancellation","refunded":9007199254740993,"status":"finalized","subtotal":-9007199254740993,"tax":9007199254740993,"taxes":[{"amount":9007199254740993,"name":"sample","rate":"12345.6789","taxable_amount":9007199254740993}],"total":-9007199254740993,"type":"debt_cancellation"}',
  });
  await client.creditNotes.void("id");
  assert.deepEqual(requests, ["POST /api/v2/credit-notes/id/void"]);
});

test("credit_notes.download_xml", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/octet-stream",
    body: "sample",
  });
  assert.equal(await (await client.creditNotes.downloadXml("id")).text(), "sample");
  assert.deepEqual(requests, ["GET /api/v2/credit-notes/id/xml"]);
});
