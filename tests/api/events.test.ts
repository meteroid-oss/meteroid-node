// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  parseJson,
  IngestEventsSerializer,
  AmendEventSerializer,
  VoidEventSerializer,
} from "../../src/index.js";
import { mock } from "./mock.js";

test("events.ingest", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"accepted":-9007199254740993,"rejected":[{"event_id":"sample","index":-9007199254740993,"message":"sample","path":"sample"}]}',
  });
  await client.events.ingest(
    IngestEventsSerializer.parse(
      parseJson('{"events":[{"code":"sample","customer":"sample","event_id":"sample"}]}')
    )
  );
  assert.deepEqual(requests, ["POST /api/v2/events/ingest"]);
});

test("events.amend", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"ingested_at":"2023-12-31T23:59:59.999-05:30"}',
  });
  await client.events.amend(
    "id",
    AmendEventSerializer.parse(
      parseJson(
        '{"customer":"sample","properties":{"alpha":"sample"},"timestamp":"2024-03-15T10:30:45.123+02:00"}'
      )
    )
  );
  assert.deepEqual(requests, ["POST /api/v2/events/id/amend"]);
});

test("events.void", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"ingested_at":"2023-12-31T23:59:59.999-05:30"}',
  });
  await client.events.void(
    "id",
    VoidEventSerializer.parse(parseJson('{"customer":"sample"}'))
  );
  assert.deepEqual(requests, ["POST /api/v2/events/id/void"]);
});
