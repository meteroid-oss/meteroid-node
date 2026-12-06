// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import { mock } from "./mock.js";

test("pricing_pages.retrieve", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"cards":[{"free":false,"hide_price":true,"highlights":["sample"],"name":"sample","options":["sample"],"plan":{"code":"sample","id":"plan_id_49"},"popular":false,"sales_led":false}],"currencies":["sample"],"currency":"sample","family":{"code":"sample","id":"product_family_id_95"},"name":"sample","options":[{"alias":"sample","name":"sample"}]}',
  });
  await client.pricingPages.retrieve("family");
  assert.deepEqual(requests, ["GET /api/v2/pricing-pages/family"]);
});
