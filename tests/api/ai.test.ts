// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import { parseJson, OtlpTracesSerializer } from "../../src/index.js";
import { mock } from "./mock.js";

test("ai.export_traces", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '"otlp_traces_response_0"',
  });
  await client.ai.exportTraces(OtlpTracesSerializer.parse(parseJson('"otlp_traces_0"')));
  assert.deepEqual(requests, ["POST /api/v2/events/otlp/v1/traces"]);
});
