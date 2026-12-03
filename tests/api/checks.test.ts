// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import { mock } from "./mock.js";

test("checks.check_entitlement", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"allowed":false,"as_of":"2024-03-15T10:30:45.123+02:00","attributes_ignored":["sample"],"exact":true,"feature":{"code":"sample","id":"feature_id_29"},"has_access":true,"in_overage":true,"lag_ms":-9007199254740993,"levels":[{"allowed":false,"in_overage":false,"near_limit":true,"path":"sample"}],"limits":[{"behavior":"SOFT","has_access":true,"limit":"12345.6789","remaining":"12345.6789","usage_limit_id":"usage_limit_id_1","used":"-0.000123"}],"near_limit":false,"reason":"USAGE_UNAVAILABLE","usage_source":"read","warnings":["sample"]}',
  });
  await client.checks.checkEntitlement("id_or_alias", "feature_id_or_code");
  assert.deepEqual(requests, [
    "GET /api/v1/customers/id_or_alias/entitlements/feature_id_or_code/check",
  ]);
});
