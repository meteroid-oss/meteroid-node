# Meteroid Node.js SDK

The official Node.js / TypeScript SDK for [Meteroid](https://meteroid.com), the open-source billing and pricing platform. Meteroid manages subscriptions, usage-based billing and metering, invoicing and revenue analytics; this library calls its REST API and verifies its webhooks, against Meteroid Cloud (`https://api.meteroid.com`) or a self-hosted instance.

[Website](https://meteroid.com) · [Documentation](https://docs.meteroid.com) · [API reference](https://docs.meteroid.com/api-reference) · [Meteroid on GitHub](https://github.com/meteroid-oss/meteroid)

This is the SDK of Meteroid's API v2 (`/api/v2`), from 1.0.0. The API v1 SDK is maintained on the [`v1` branch](https://github.com/meteroid-oss/meteroid-node/tree/v1), released as 0.x.

```sh
npm install @meteroid/node
```

The package ships ESM and CommonJS builds and runs on Node.js 20+, Deno, Bun, browsers and edge
runtimes: it only needs `fetch`. Every method of the API is listed in [api.md](api.md).

## Usage

```ts
import { Meteroid } from "@meteroid/node";

const client = new Meteroid({ apiKey: "your-api-key" });

const addOn = await client.addOns.retrieve("id_or_code");
console.log(addOn);
```

Without `apiKey`, the client reads the `METEROID_API_KEY` environment variable, and
without `baseURL` the `METEROID_BASE_URL` one, then the API's default server URL. When the
API declares no server, one of them is required. The other options are `timeout` (milliseconds),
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
  await client.addOns.retrieve("id_or_code");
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
const { data, response, requestId } = await client.addOns.retrieve("id_or_code").withResponse();
const raw: Response = await client.addOns.retrieve("id_or_code").asResponse(); // body unread
```

## Pagination

List methods return a `PagePromise`. Await it for the first `Page`: the response body, whose
properties are read on the page, with `items` (the items of the page), `hasNextPage()`,
`getNextPage()` and `iterPages()`. A property named like one of these stays on `page.body`, the
decoded body, next to `page.response`. Iterating a `PagePromise` or a `Page` with `for await`
yields every item, the next pages being fetched on demand.

```ts
const page = await client.addOns.list();
console.log(page.items, page.nextCursor);

for await (const addOn of client.addOns.list()) {
  console.log(addOn);
}

for await (const each of page.iterPages()) {
  console.log(each.items.length, each.hasNextPage());
}
```

## Downloads

A binary response comes as a `BinaryResponse`, its body unread until you consume it: `bytes()`,
`arrayBuffer()`, `blob()` or `text()` read it whole, `for await` and `body` give its chunks as
they arrive, and Node's `writeFile` streams it to disk:

```ts
import { writeFile } from "node:fs/promises";

const content = await (await client.creditNotes.downloadPdf("id")).bytes();
await writeFile("download.bin", await client.creditNotes.downloadPdf("id"));
```

An error status rejects before any body, retries end once the headers arrive, and the timeout
covers the headers, then each read, not the whole download.

## Retries and timeouts

Connection errors, timeouts, 408, 429 and 5xx responses are retried twice with exponential
backoff, honouring `Retry-After` and `retry-after-ms`, when the request is idempotent or carries
an `Idempotency-Key`, and 429 responses of every request. Each attempt times out after
`timeout` milliseconds (`Infinity` waits forever).

```ts
const client = new Meteroid({ maxRetries: 5, timeout: 20_000 });
await client.addOns.retrieve("id_or_code", { maxRetries: 0, timeout: 5_000 });
```

`middleware` wraps every attempt, for logging, caching or custom headers, and `fetch` replaces
the `fetch` implementation.

- Source: https://github.com/meteroid-oss/meteroid-node
- License: Apache-2.0

_Generated by [perseid](https://github.com/meteroid-oss/perseid)._
