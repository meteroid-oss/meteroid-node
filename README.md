# Meteroid Node.js SDK

The official Node.js / TypeScript SDK for [Meteroid](https://meteroid.com), the open-source billing and pricing platform. Meteroid manages subscriptions, usage-based billing and metering, invoicing and revenue analytics; this library calls its REST API and verifies its webhooks, against Meteroid Cloud (`https://api.meteroid.com`) or a self-hosted instance.

[Website](https://meteroid.com) · [Documentation](https://docs.meteroid.com) · [API reference](https://docs.meteroid.com/api-reference) · [Meteroid on GitHub](https://github.com/meteroid-oss/meteroid)

```sh
npm install @meteroid/node
```

The package ships ESM and CommonJS builds and runs on Node.js 20+, Deno, Bun, browsers and edge
runtimes: it only needs `fetch`. Every method of the API is listed in [api.md](api.md).

## API v1 (this branch)

This is the SDK's **v1 line**: it calls Meteroid's API v1 (`/api/v1`), is released as 0.x from the
`v1` branch, and gets fixes only. New integrations should use the API v2 SDK, released from 1.0.0
on `main`. Stay on 0.x by pinning it:

```sh
npm install @meteroid/node@^0.32
```

The operations API v1 alone keeps are only in this line: batch jobs, the per-owner entitlement
writes (add-ons, plan versions, products, `PATCH`/`DELETE` of an entitlement), a plan's `PUT`,
publish and minimum, a credit unit's prices, a customer's `PUT`, and the invoice and credit note
downloads. API v2 covers the rest under its own model.

## Usage

```ts
import { Meteroid } from "@meteroid/node";

const client = new Meteroid({ apiKey: "your-api-key" });

const addOn = await client.addOns.retrieve("addon_id");
console.log(addOn);
```

Without `apiKey`, the client reads the `METEROID_API_KEY` environment variable, and
without `baseURL` the `METEROID_BASE_URL` one, then `https://api.meteroid.com`. The other options are `timeout` (milliseconds),
`maxRetries`, `defaultHeaders`, `defaultQuery`, `fetch`, `middleware` and `debug`.

Every API area is a property of the client, and every method takes a last `RequestOptions`
argument: `{ signal, headers, query, timeout, maxRetries, idempotencyKey }`.

## Models

Models are plain objects with camelCase properties, converted from and to their JSON form by
`XSerializer.parse(json)` and `XSerializer.serialize(value)`. Properties the API sends that this
version of the SDK does not know are kept under their JSON names, and sent back when the object
is serialized: `(value as typeof value & { new_field?: string }).new_field`.

## Errors

Everything the SDK throws is a `MeteroidError`:

| Error | When |
|---|---|
| `APIError` | A non-2xx response: `status`, `headers`, `requestId`, `body` (the raw text) and `error` (the body parsed with its declared schema, else as JSON) |
| `BadRequestError`, `AuthenticationError`, `PermissionDeniedError`, `NotFoundError`, `ConflictError`, `UnprocessableEntityError`, `RateLimitError`, `InternalServerError` | `APIError`s of statuses 400, 401, 403, 404, 409, 422, 429 and 5xx |
| `APIConnectionError` | No response: DNS, TLS or network failure, with the transport error as `cause` |
| `APIConnectionTimeoutError` | No response within the timeout (an `APIConnectionError`) |
| `APIUserAbortError` | The call's `signal` aborted |
| `APIDecodeError` | A successful response that is not valid JSON or not the expected event stream |

```ts
import { NotFoundError } from "@meteroid/node";

try {
  await client.addOns.retrieve("addon_id");
} catch (error) {
  if (error instanceof NotFoundError) {
    console.log(error.status, error.requestId, error.error);
  }
}
```

## Raw responses

Every method returns an `APIPromise`: await it for the parsed body, or ask for the HTTP response
too.

```ts
const { data, response, requestId } = await client.addOns.retrieve("addon_id").withResponse();
const raw: Response = await client.addOns.retrieve("addon_id").asResponse(); // body unread
```

## Pagination

List methods return a `PagePromise`. Await it for the first `Page`: the response body, whose
properties are read on the page, with `items` (the items of the page), `hasNextPage()`,
`getNextPage()` and `iterPages()`. A property named like one of these stays on `page.body`, the
decoded body, next to `page.response`. Iterating a `PagePromise` or a `Page` with `for await`
yields every item, the next pages being fetched on demand.

```ts
const page = await client.addOns.list();
console.log(page.items, page.paginationMeta?.totalPages);

for await (const addOn of client.addOns.list()) {
  console.log(addOn);
}

for await (const each of page.iterPages()) {
  console.log(each.items.length, each.hasNextPage());
}
```

## Retries and timeouts

Connection errors, timeouts, 408, 429 and 5xx responses are retried twice with exponential
backoff, honouring `Retry-After` and `retry-after-ms`, when the request is idempotent or carries
an `Idempotency-Key`. Each attempt times out after
`timeout` milliseconds (`Infinity` waits forever).

```ts
const client = new Meteroid({ maxRetries: 5, timeout: 20_000 });
await client.addOns.retrieve("addon_id", { maxRetries: 0, timeout: 5_000 });
```

`middleware` wraps every attempt, for logging, caching or custom headers, and `fetch` replaces
the `fetch` implementation.

- Source: https://github.com/meteroid-oss/meteroid-node
- License: Apache-2.0

_Generated by [perseid](https://github.com/meteroid-oss/perseid)._
