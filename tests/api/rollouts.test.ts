// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  parseJson,
  CreateRolloutSerializer,
  CancelRolloutSerializer,
  ScheduleRolloutSerializer,
} from "../../src/index.js";
import { mock } from "./mock.js";

test("rollouts.list", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"data":[{"counts":{"applied":-9007199254740993,"blocked":-9007199254740993,"changed":-9007199254740993,"failed":-9007199254740993,"left_out":-9007199254740993,"notices_sent":9007199254740993,"preparing":9007199254740993,"ready":9007199254740993,"sales_led":9007199254740993,"self_serve":-9007199254740993,"superseded":9007199254740993,"to_review":-9007199254740993,"total":-9007199254740993,"withdrawn":-9007199254740993,"written":9007199254740993},"created_at":"2023-12-31T23:59:59.999-05:30","currencies":["sample"],"id":"sample","kind":"indexation","name":"sample","retire_source":false,"revision":-2147483648,"settings":{"contract_cap":"contract_uplift","delay_months":-2147483648,"negotiated":"list","notice_days":-2147483648,"notify":false,"ramp":false,"review_days":123456789,"review_default":"accept","sales_led":"automatic"},"source_plan":{"code":"sample","id":"plan_id_2"},"source_versions":[2147483647],"status":"draft","totals":[{"after_monthly_amount":-9007199254740993,"before_monthly_amount":9007199254740993,"currency":"sample","subscriptions":9007199254740993}]}],"has_more":true,"next_cursor":"sample"}',
  });
  await client.rollouts.list();
  assert.deepEqual(requests, ["GET /api/v2/rollouts"]);
});

test("rollouts.create", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"counts":{"applied":-9007199254740993,"blocked":-9007199254740993,"changed":9007199254740993,"failed":9007199254740993,"left_out":-9007199254740993,"notices_sent":9007199254740993,"preparing":9007199254740993,"ready":-9007199254740993,"sales_led":-9007199254740993,"self_serve":-9007199254740993,"superseded":-9007199254740993,"to_review":-9007199254740993,"total":-9007199254740993,"withdrawn":-9007199254740993,"written":-9007199254740993},"created_at":"2024-03-15T10:30:45.123+02:00","currencies":["sample"],"id":"sample","kind":"indexation","name":"sample","retire_source":false,"revision":2147483647,"settings":{"contract_cap":"contract_uplift","delay_months":2147483647,"negotiated":"keep_discount","notice_days":2147483647,"notify":false,"ramp":false,"review_days":2147483647,"review_default":"keep","sales_led":"automatic"},"source_plan":{"code":"sample","id":"plan_id_40"},"source_versions":[-2147483648],"status":"scheduled","totals":[{"after_monthly_amount":-9007199254740993,"before_monthly_amount":9007199254740993,"currency":"sample","subscriptions":9007199254740993}]}',
  });
  await client.rollouts.create(
    CreateRolloutSerializer.parse(
      parseJson('{"kind":"plan_move","name":"sample","source_plan":"sample"}')
    )
  );
  assert.deepEqual(requests, ["POST /api/v2/rollouts"]);
});

test("rollouts.retrieve", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"counts":{"applied":-9007199254740993,"blocked":-9007199254740993,"changed":9007199254740993,"failed":9007199254740993,"left_out":-9007199254740993,"notices_sent":9007199254740993,"preparing":9007199254740993,"ready":-9007199254740993,"sales_led":-9007199254740993,"self_serve":-9007199254740993,"superseded":-9007199254740993,"to_review":-9007199254740993,"total":-9007199254740993,"withdrawn":-9007199254740993,"written":-9007199254740993},"created_at":"2024-03-15T10:30:45.123+02:00","currencies":["sample"],"id":"sample","kind":"indexation","name":"sample","retire_source":false,"revision":2147483647,"settings":{"contract_cap":"contract_uplift","delay_months":2147483647,"negotiated":"keep_discount","notice_days":2147483647,"notify":false,"ramp":false,"review_days":2147483647,"review_default":"keep","sales_led":"automatic"},"source_plan":{"code":"sample","id":"plan_id_40"},"source_versions":[-2147483648],"status":"scheduled","totals":[{"after_monthly_amount":-9007199254740993,"before_monthly_amount":9007199254740993,"currency":"sample","subscriptions":9007199254740993}]}',
  });
  await client.rollouts.retrieve("id");
  assert.deepEqual(requests, ["GET /api/v2/rollouts/id"]);
});

test("rollouts.cancel", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"counts":{"applied":-9007199254740993,"blocked":-9007199254740993,"changed":9007199254740993,"failed":9007199254740993,"left_out":-9007199254740993,"notices_sent":9007199254740993,"preparing":9007199254740993,"ready":-9007199254740993,"sales_led":-9007199254740993,"self_serve":-9007199254740993,"superseded":-9007199254740993,"to_review":-9007199254740993,"total":-9007199254740993,"withdrawn":-9007199254740993,"written":-9007199254740993},"created_at":"2024-03-15T10:30:45.123+02:00","currencies":["sample"],"id":"sample","kind":"indexation","name":"sample","retire_source":false,"revision":2147483647,"settings":{"contract_cap":"contract_uplift","delay_months":2147483647,"negotiated":"keep_discount","notice_days":2147483647,"notify":false,"ramp":false,"review_days":2147483647,"review_default":"keep","sales_led":"automatic"},"source_plan":{"code":"sample","id":"plan_id_40"},"source_versions":[-2147483648],"status":"scheduled","totals":[{"after_monthly_amount":-9007199254740993,"before_monthly_amount":9007199254740993,"currency":"sample","subscriptions":9007199254740993}]}',
  });
  await client.rollouts.cancel("id", CancelRolloutSerializer.parse(parseJson("{}")));
  assert.deepEqual(requests, ["POST /api/v2/rollouts/id/cancel"]);
});

test("rollouts.schedule", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"counts":{"applied":-9007199254740993,"blocked":-9007199254740993,"changed":9007199254740993,"failed":9007199254740993,"left_out":-9007199254740993,"notices_sent":9007199254740993,"preparing":9007199254740993,"ready":-9007199254740993,"sales_led":-9007199254740993,"self_serve":-9007199254740993,"superseded":-9007199254740993,"to_review":-9007199254740993,"total":-9007199254740993,"withdrawn":-9007199254740993,"written":-9007199254740993},"created_at":"2024-03-15T10:30:45.123+02:00","currencies":["sample"],"id":"sample","kind":"indexation","name":"sample","retire_source":false,"revision":2147483647,"settings":{"contract_cap":"contract_uplift","delay_months":2147483647,"negotiated":"keep_discount","notice_days":2147483647,"notify":false,"ramp":false,"review_days":2147483647,"review_default":"keep","sales_led":"automatic"},"source_plan":{"code":"sample","id":"plan_id_40"},"source_versions":[-2147483648],"status":"scheduled","totals":[{"after_monthly_amount":-9007199254740993,"before_monthly_amount":9007199254740993,"currency":"sample","subscriptions":9007199254740993}]}',
  });
  await client.rollouts.schedule(
    "id",
    ScheduleRolloutSerializer.parse(parseJson('{"revision":-2147483648}'))
  );
  assert.deepEqual(requests, ["POST /api/v2/rollouts/id/schedule"]);
});

test("rollouts.list_subscriptions", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"data":[{"customer":{"id":"customer_id_20","name":"sample"},"notify":true,"review":"none","segment_reasons":["contract"],"status":"failed","subscription":{"id":"subscription_id_49"}}],"has_more":true,"next_cursor":"sample"}',
  });
  await client.rollouts.listSubscriptions("id");
  assert.deepEqual(requests, ["GET /api/v2/rollouts/id/subscriptions"]);
});

test("rollouts.list_subscription_price_changes", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"data":[{"currency":"sample","effective_date":"2024-02-29","lines":[{"change":"repriced","name":"sample","usage":true}],"period_months":2147483647,"rollout":"sample"}]}',
  });
  await client.rollouts.listSubscriptionPriceChanges("id_or_external_id");
  assert.deepEqual(requests, [
    "GET /api/v2/subscriptions/id_or_external_id/price-changes",
  ]);
});
