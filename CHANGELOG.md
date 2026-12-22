# Changelog

## [2.9.0](https://github.com/meteroid-oss/meteroid-node/compare/v2.8.0...v2.9.0) (2026-12-22)


### Bug Fixes

* **api:** update SDKs to Meteroid API v2 2026-12-04 ([#65](https://github.com/meteroid-oss/meteroid-node/issues/65)) ([18c3ae7](https://github.com/meteroid-oss/meteroid-node/commit/18c3ae7c85bb767656471d58d105b294fab6eb6b))

## [2.8.0](https://github.com/meteroid-oss/meteroid-node/compare/v2.7.0...v2.8.0) (2026-12-20)


### Bug Fixes

* **api:** update SDKs to Meteroid API v2 2026-12-04 ([#63](https://github.com/meteroid-oss/meteroid-node/issues/63)) ([3098873](https://github.com/meteroid-oss/meteroid-node/commit/3098873043c6e36b750680c14b215791e6adbcc9))

## [2.7.0](https://github.com/meteroid-oss/meteroid-node/compare/v2.6.0...v2.7.0) (2026-12-20)


### Features

* **api:** add `GET /api/v2/customers/{id_or_external_id}/payment-method-options`, `POST /api/v2/customers/{id_or_external_id}/payment-method-setups` ([02cd7ea](https://github.com/meteroid-oss/meteroid-node/commit/02cd7eaf08f7264b32adf03a90d314e7aeb731fd))
* **api:** update SDKs to Meteroid API v2 2026-12-04 ([#61](https://github.com/meteroid-oss/meteroid-node/issues/61)) ([02cd7ea](https://github.com/meteroid-oss/meteroid-node/commit/02cd7eaf08f7264b32adf03a90d314e7aeb731fd))

## [2.6.0](https://github.com/meteroid-oss/meteroid-node/compare/v2.5.0...v2.6.0) (2026-12-17)


### Features

* **api:** update `POST /api/v2/customers/{id_or_external_id}/portal-token` ([99e6d1e](https://github.com/meteroid-oss/meteroid-node/commit/99e6d1e7e9554b5bf92533c1650721aa8e356446))
* **api:** update SDKs to Meteroid API v2 2026-12-04 ([#59](https://github.com/meteroid-oss/meteroid-node/issues/59)) ([99e6d1e](https://github.com/meteroid-oss/meteroid-node/commit/99e6d1e7e9554b5bf92533c1650721aa8e356446))

## [2.5.0](https://github.com/meteroid-oss/meteroid-node/compare/v2.4.0...v2.5.0) (2026-12-17)


### ⚠ BREAKING CHANGES

* **api:** update SDKs to Meteroid API v2 2026-12-04 ([#57](https://github.com/meteroid-oss/meteroid-node/issues/57))
* **api:** `GET /api/v2/webhooks/events`: added `#/components/schemas/InvoiceMarkedUncollectibleEvent` to the `data/items/` response property `oneOf` list for the response status `200`
* **api:** `GET /api/v2/webhooks/events/{id}`: added `#/components/schemas/InvoiceMarkedUncollectibleEvent` to the response body `oneOf` list for the response status `200`

### Features

* **api:** `GET /api/v2/webhooks/events/{id}`: added `#/components/schemas/InvoiceMarkedUncollectibleEvent` to the response body `oneOf` list for the response status `200` ([7363a20](https://github.com/meteroid-oss/meteroid-node/commit/7363a20d56678ce036cdbf656d7f9a8935642973))
* **api:** `GET /api/v2/webhooks/events`: added `#/components/schemas/InvoiceMarkedUncollectibleEvent` to the `data/items/` response property `oneOf` list for the response status `200` ([7363a20](https://github.com/meteroid-oss/meteroid-node/commit/7363a20d56678ce036cdbf656d7f9a8935642973))
* **api:** update `GET /api/v2/webhooks/endpoints`, `GET /api/v2/webhooks/endpoints/{id}`, `GET /api/v2/webhooks/events`, `GET /api/v2/webhooks/events/{id}`, `PATCH /api/v2/webhooks/endpoints/{id}` and 3 more ([7363a20](https://github.com/meteroid-oss/meteroid-node/commit/7363a20d56678ce036cdbf656d7f9a8935642973))
* **api:** update SDKs to Meteroid API v2 2026-12-04 ([#57](https://github.com/meteroid-oss/meteroid-node/issues/57)) ([7363a20](https://github.com/meteroid-oss/meteroid-node/commit/7363a20d56678ce036cdbf656d7f9a8935642973))

## [2.4.0](https://github.com/meteroid-oss/meteroid-node/compare/v2.3.0...v2.4.0) (2026-12-17)


### ⚠ BREAKING CHANGES

* **api:** update SDKs to Meteroid API v2 2026-12-04 ([#55](https://github.com/meteroid-oss/meteroid-node/issues/55))
* **api:** `DELETE /api/v2/subscriptions/{id_or_external_id}/schedule/{id}`: api path removed without deprecation
* **api:** `GET /api/v2/subscriptions/{id_or_external_id}/phases`: api path removed without deprecation
* **api:** `GET /api/v2/subscriptions/{id_or_external_id}/schedule`: api path removed without deprecation
* **api:** `POST /api/v2/licenses/{id}/offline`: api path removed without deprecation
* **api:** `POST /api/v2/subscriptions/{id_or_external_id}/phases`: api path removed without deprecation
* **api:** `POST /api/v2/subscriptions/{id_or_external_id}/phases/preview`: api path removed without deprecation

### Features

* **api:** `DELETE /api/v2/subscriptions/{id_or_external_id}/schedule/{id}`: api path removed without deprecation ([4d6cdc9](https://github.com/meteroid-oss/meteroid-node/commit/4d6cdc9a8653b274d596e9afafd25b9501850546))
* **api:** `GET /api/v2/subscriptions/{id_or_external_id}/phases`: api path removed without deprecation ([4d6cdc9](https://github.com/meteroid-oss/meteroid-node/commit/4d6cdc9a8653b274d596e9afafd25b9501850546))
* **api:** `GET /api/v2/subscriptions/{id_or_external_id}/schedule`: api path removed without deprecation ([4d6cdc9](https://github.com/meteroid-oss/meteroid-node/commit/4d6cdc9a8653b274d596e9afafd25b9501850546))
* **api:** `POST /api/v2/licenses/{id}/offline`: api path removed without deprecation ([4d6cdc9](https://github.com/meteroid-oss/meteroid-node/commit/4d6cdc9a8653b274d596e9afafd25b9501850546))
* **api:** `POST /api/v2/subscriptions/{id_or_external_id}/phases/preview`: api path removed without deprecation ([4d6cdc9](https://github.com/meteroid-oss/meteroid-node/commit/4d6cdc9a8653b274d596e9afafd25b9501850546))
* **api:** `POST /api/v2/subscriptions/{id_or_external_id}/phases`: api path removed without deprecation ([4d6cdc9](https://github.com/meteroid-oss/meteroid-node/commit/4d6cdc9a8653b274d596e9afafd25b9501850546))
* **api:** add `DELETE /api/v2/subscriptions/{id_or_external_id}/scheduled-changes/{id}`, `GET /api/v2/subscriptions/{id_or_external_id}/scheduled-changes`, `GET /api/v2/subscriptions/{id_or_external_id}/timeline`, `POST /api/v2/licenses/{id}/sign-offline`, `POST /api/v2/subscriptions/{id_or_external_id}/timeline` and 1 more ([4d6cdc9](https://github.com/meteroid-oss/meteroid-node/commit/4d6cdc9a8653b274d596e9afafd25b9501850546))
* **api:** update SDKs to Meteroid API v2 2026-12-04 ([#55](https://github.com/meteroid-oss/meteroid-node/issues/55)) ([4d6cdc9](https://github.com/meteroid-oss/meteroid-node/commit/4d6cdc9a8653b274d596e9afafd25b9501850546))
* **api:** update the API definitions ([4d6cdc9](https://github.com/meteroid-oss/meteroid-node/commit/4d6cdc9a8653b274d596e9afafd25b9501850546))

## [2.3.0](https://github.com/meteroid-oss/meteroid-node/compare/v2.2.0...v2.3.0) (2026-12-13)


### Bug Fixes

* **api:** update SDKs to Meteroid API v2 2026-12-04 ([#53](https://github.com/meteroid-oss/meteroid-node/issues/53)) ([b0be406](https://github.com/meteroid-oss/meteroid-node/commit/b0be4068723e9de5a13b4a29473bbfdbc54fba8b))

## [2.2.0](https://github.com/meteroid-oss/meteroid-node/compare/v2.1.0...v2.2.0) (2026-12-11)


### ⚠ BREAKING CHANGES

* **api:** update SDKs to Meteroid API v2 2026-12-04 ([#51](https://github.com/meteroid-oss/meteroid-node/issues/51))
* **api:** `GET /api/v2/metrics`: removed the required property `data/items/counts_money` from the response with the `200` status
* **api:** `GET /api/v2/metrics/{id_or_code}`: removed the required property `counts_money` from the response with the `200` status
* **api:** `GET /api/v2/pricing-pages/{family}`: removed the required property `cards/items/price/levels/counts_money` from the response with the `200` status
* **api:** `GET /api/v2/webhooks/events`: added `#/components/schemas/InvoiceFinalizeFailedEvent` to the `data/items/` response property `oneOf` list for the response status `200`
* **api:** `GET /api/v2/webhooks/events`: removed the required property `data/items/oneOf[#/components/schemas/MetricArchivedEvent]/data/counts_money` from the response with the `200` status
* **api:** `GET /api/v2/webhooks/events`: removed the required property `data/items/oneOf[#/components/schemas/MetricCreatedEvent]/data/counts_money` from the response with the `200` status
* **api:** `GET /api/v2/webhooks/events`: removed the required property `data/items/oneOf[#/components/schemas/MetricUpdatedEvent]/data/counts_money` from the response with the `200` status
* **api:** `GET /api/v2/webhooks/events/{id}`: added `#/components/schemas/InvoiceFinalizeFailedEvent` to the response body `oneOf` list for the response status `200`
* **api:** `GET /api/v2/webhooks/events/{id}`: removed the required property `oneOf[#/components/schemas/MetricArchivedEvent]/data/counts_money` from the response with the `200` status
* **api:** `GET /api/v2/webhooks/events/{id}`: removed the required property `oneOf[#/components/schemas/MetricCreatedEvent]/data/counts_money` from the response with the `200` status
* **api:** 8 more breaking changes

### Features

* **api:** `GET /api/v2/metrics/{id_or_code}`: removed the required property `counts_money` from the response with the `200` status ([6e868a9](https://github.com/meteroid-oss/meteroid-node/commit/6e868a9c5e64c96d8ff8fe7020dcce55f7ac967d))
* **api:** `GET /api/v2/metrics`: removed the required property `data/items/counts_money` from the response with the `200` status ([6e868a9](https://github.com/meteroid-oss/meteroid-node/commit/6e868a9c5e64c96d8ff8fe7020dcce55f7ac967d))
* **api:** `GET /api/v2/pricing-pages/{family}`: removed the required property `cards/items/price/levels/counts_money` from the response with the `200` status ([6e868a9](https://github.com/meteroid-oss/meteroid-node/commit/6e868a9c5e64c96d8ff8fe7020dcce55f7ac967d))
* **api:** `GET /api/v2/webhooks/events/{id}`: added `#/components/schemas/InvoiceFinalizeFailedEvent` to the response body `oneOf` list for the response status `200` ([6e868a9](https://github.com/meteroid-oss/meteroid-node/commit/6e868a9c5e64c96d8ff8fe7020dcce55f7ac967d))
* **api:** `GET /api/v2/webhooks/events/{id}`: removed the required property `oneOf[#/components/schemas/MetricArchivedEvent]/data/counts_money` from the response with the `200` status ([6e868a9](https://github.com/meteroid-oss/meteroid-node/commit/6e868a9c5e64c96d8ff8fe7020dcce55f7ac967d))
* **api:** `GET /api/v2/webhooks/events/{id}`: removed the required property `oneOf[#/components/schemas/MetricCreatedEvent]/data/counts_money` from the response with the `200` status ([6e868a9](https://github.com/meteroid-oss/meteroid-node/commit/6e868a9c5e64c96d8ff8fe7020dcce55f7ac967d))
* **api:** `GET /api/v2/webhooks/events`: added `#/components/schemas/InvoiceFinalizeFailedEvent` to the `data/items/` response property `oneOf` list for the response status `200` ([6e868a9](https://github.com/meteroid-oss/meteroid-node/commit/6e868a9c5e64c96d8ff8fe7020dcce55f7ac967d))
* **api:** `GET /api/v2/webhooks/events`: removed the required property `data/items/oneOf[#/components/schemas/MetricArchivedEvent]/data/counts_money` from the response with the `200` status ([6e868a9](https://github.com/meteroid-oss/meteroid-node/commit/6e868a9c5e64c96d8ff8fe7020dcce55f7ac967d))
* **api:** `GET /api/v2/webhooks/events`: removed the required property `data/items/oneOf[#/components/schemas/MetricCreatedEvent]/data/counts_money` from the response with the `200` status ([6e868a9](https://github.com/meteroid-oss/meteroid-node/commit/6e868a9c5e64c96d8ff8fe7020dcce55f7ac967d))
* **api:** `GET /api/v2/webhooks/events`: removed the required property `data/items/oneOf[#/components/schemas/MetricUpdatedEvent]/data/counts_money` from the response with the `200` status ([6e868a9](https://github.com/meteroid-oss/meteroid-node/commit/6e868a9c5e64c96d8ff8fe7020dcce55f7ac967d))
* **api:** 8 more breaking changes ([6e868a9](https://github.com/meteroid-oss/meteroid-node/commit/6e868a9c5e64c96d8ff8fe7020dcce55f7ac967d))
* **api:** update `GET /api/v2/credit-notes`, `GET /api/v2/credit-notes/{id}`, `GET /api/v2/invoices`, `GET /api/v2/invoices/{id}`, `GET /api/v2/metrics` and 55 more ([6e868a9](https://github.com/meteroid-oss/meteroid-node/commit/6e868a9c5e64c96d8ff8fe7020dcce55f7ac967d))
* **api:** update SDKs to Meteroid API v2 2026-12-04 ([#51](https://github.com/meteroid-oss/meteroid-node/issues/51)) ([6e868a9](https://github.com/meteroid-oss/meteroid-node/commit/6e868a9c5e64c96d8ff8fe7020dcce55f7ac967d))

## [2.1.0](https://github.com/meteroid-oss/meteroid-node/compare/v2.0.1...v2.1.0) (2026-12-11)


### ⚠ BREAKING CHANGES

* **api:** update SDKs to Meteroid API v2 2026-12-04 ([#49](https://github.com/meteroid-oss/meteroid-node/issues/49))
* **api:** `POST webhook:metric.archived`: added the new required request property `data/counts_money`
* **api:** `POST webhook:metric.created`: added the new required request property `data/counts_money`
* **api:** `POST webhook:metric.updated`: added the new required request property `data/counts_money`

### Features

* **api:** `POST webhook:metric.archived`: added the new required request property `data/counts_money` ([354f6df](https://github.com/meteroid-oss/meteroid-node/commit/354f6dfecd2a63bc1b85d51294983ee35930d944))
* **api:** `POST webhook:metric.created`: added the new required request property `data/counts_money` ([354f6df](https://github.com/meteroid-oss/meteroid-node/commit/354f6dfecd2a63bc1b85d51294983ee35930d944))
* **api:** `POST webhook:metric.updated`: added the new required request property `data/counts_money` ([354f6df](https://github.com/meteroid-oss/meteroid-node/commit/354f6dfecd2a63bc1b85d51294983ee35930d944))
* **api:** add `DELETE /api/v2/customers/{id_or_external_id}/payment-methods/{id}` ([354f6df](https://github.com/meteroid-oss/meteroid-node/commit/354f6dfecd2a63bc1b85d51294983ee35930d944))
* **api:** update `DELETE /api/v2/plans/{id_or_code}/draft/term`, `DELETE /api/v2/subscriptions/{id_or_external_id}/schedule/{id}`, `GET /api/v2/coupons`, `GET /api/v2/coupons/{id_or_code}`, `GET /api/v2/metrics` and 112 more ([354f6df](https://github.com/meteroid-oss/meteroid-node/commit/354f6dfecd2a63bc1b85d51294983ee35930d944))
* **api:** update SDKs to Meteroid API v2 2026-12-04 ([#49](https://github.com/meteroid-oss/meteroid-node/issues/49)) ([354f6df](https://github.com/meteroid-oss/meteroid-node/commit/354f6dfecd2a63bc1b85d51294983ee35930d944))

## [2.0.1](https://github.com/meteroid-oss/meteroid-node/compare/v2.0.0...v2.0.1) (2026-12-09)


### Bug Fixes

* **api:** update SDKs to Meteroid API v2 2026-12-04 ([#46](https://github.com/meteroid-oss/meteroid-node/issues/46)) ([f0274f0](https://github.com/meteroid-oss/meteroid-node/commit/f0274f002691b89ef7ce43768ceed0c5bb18f565))

## [2.0.0](https://github.com/meteroid-oss/meteroid-node/compare/v1.1.1...v2.0.0) (2026-12-09)


### ⚠ BREAKING CHANGES

* **api:** update SDKs to Meteroid API v2 2026-12-04 ([#44](https://github.com/meteroid-oss/meteroid-node/issues/44))
* **api:** `POST webhook:invoice.accounting_pdf_generated`: added the new required request property `data/auto_collection`
* **api:** `POST webhook:invoice.closed`: added the new required request property `data/auto_collection`
* **api:** `POST webhook:invoice.consolidated`: added the new required request property `data/auto_collection`
* **api:** `POST webhook:invoice.created`: added the new required request property `data/auto_collection`
* **api:** `POST webhook:invoice.finalized`: added the new required request property `data/auto_collection`
* **api:** `POST webhook:invoice.paid`: added the new required request property `data/auto_collection`
* **api:** `POST webhook:invoice.voided`: added the new required request property `data/auto_collection`

### Features

* **api:** `POST webhook:invoice.accounting_pdf_generated`: added the new required request property `data/auto_collection` ([cf5b933](https://github.com/meteroid-oss/meteroid-node/commit/cf5b933bf888b2cb672ea257d323a58f6cf887c4))
* **api:** `POST webhook:invoice.closed`: added the new required request property `data/auto_collection` ([cf5b933](https://github.com/meteroid-oss/meteroid-node/commit/cf5b933bf888b2cb672ea257d323a58f6cf887c4))
* **api:** `POST webhook:invoice.consolidated`: added the new required request property `data/auto_collection` ([cf5b933](https://github.com/meteroid-oss/meteroid-node/commit/cf5b933bf888b2cb672ea257d323a58f6cf887c4))
* **api:** `POST webhook:invoice.created`: added the new required request property `data/auto_collection` ([cf5b933](https://github.com/meteroid-oss/meteroid-node/commit/cf5b933bf888b2cb672ea257d323a58f6cf887c4))
* **api:** `POST webhook:invoice.finalized`: added the new required request property `data/auto_collection` ([cf5b933](https://github.com/meteroid-oss/meteroid-node/commit/cf5b933bf888b2cb672ea257d323a58f6cf887c4))
* **api:** `POST webhook:invoice.paid`: added the new required request property `data/auto_collection` ([cf5b933](https://github.com/meteroid-oss/meteroid-node/commit/cf5b933bf888b2cb672ea257d323a58f6cf887c4))
* **api:** `POST webhook:invoice.voided`: added the new required request property `data/auto_collection` ([cf5b933](https://github.com/meteroid-oss/meteroid-node/commit/cf5b933bf888b2cb672ea257d323a58f6cf887c4))
* **api:** add `GET /api/v2/dunning-policy`, `GET /api/v2/tenant`, `PATCH /api/v2/dunning-policy`, `PATCH /api/v2/tenant`, `POST /api/v2/credit-notes/{id}/finalize` and 1 more ([cf5b933](https://github.com/meteroid-oss/meteroid-node/commit/cf5b933bf888b2cb672ea257d323a58f6cf887c4))
* **api:** update `GET /api/v2/credit-notes`, `GET /api/v2/credit-notes/{id}`, `GET /api/v2/invoices`, `GET /api/v2/invoices/{id}`, `GET /api/v2/pricing-pages/{family}` and 58 more ([cf5b933](https://github.com/meteroid-oss/meteroid-node/commit/cf5b933bf888b2cb672ea257d323a58f6cf887c4))
* **api:** update SDKs to Meteroid API v2 2026-12-04 ([#44](https://github.com/meteroid-oss/meteroid-node/issues/44)) ([cf5b933](https://github.com/meteroid-oss/meteroid-node/commit/cf5b933bf888b2cb672ea257d323a58f6cf887c4))

## [1.1.1](https://github.com/meteroid-oss/meteroid-node/compare/v1.1.0...v1.1.1) (2026-12-08)


### Bug Fixes

* **api:** update SDKs to Meteroid API v2 2026-12-04 ([#42](https://github.com/meteroid-oss/meteroid-node/issues/42)) ([c65321a](https://github.com/meteroid-oss/meteroid-node/commit/c65321aa2dbd7d898a1c64eb77035a225903eb80))

## [1.1.0](https://github.com/meteroid-oss/meteroid-node/compare/v1.0.0...v1.1.0) (2026-12-08)


### Features

* **api:** add `DELETE /api/v2/plans/{id_or_code}/entitlements/{id}`, `GET /api/v2/plans/{id_or_code}/entitlements`, `GET /api/v2/plans/{id_or_code}/entitlements/{id}`, `PATCH /api/v2/plans/{id_or_code}/entitlements/{id}`, `POST /api/v2/events/litellm` and 2 more ([a761912](https://github.com/meteroid-oss/meteroid-node/commit/a76191274c7f2a45ae92a28ddf64345373f279c4))
* **api:** update `GET /api/v2/coupons`, `GET /api/v2/coupons/{id_or_code}`, `GET /api/v2/pricing-pages/{family}`, `GET /api/v2/test_clock`, `GET /api/v2/webhooks/events` and 12 more ([a761912](https://github.com/meteroid-oss/meteroid-node/commit/a76191274c7f2a45ae92a28ddf64345373f279c4))
* **api:** update SDKs to Meteroid API v2 2026-12-04 ([#40](https://github.com/meteroid-oss/meteroid-node/issues/40)) ([a761912](https://github.com/meteroid-oss/meteroid-node/commit/a76191274c7f2a45ae92a28ddf64345373f279c4))

## [1.0.0](https://github.com/meteroid-oss/meteroid-node/compare/v0.32.0...v1.0.0) (2026-12-07)


### ⚠ BREAKING CHANGES

* **api:** update SDKs to Meteroid API v2 2026-12-04 ([#35](https://github.com/meteroid-oss/meteroid-node/issues/35))
* **api:** `DELETE /api/v1/connected-accounts/{id}`: api path removed without deprecation
* **api:** `DELETE /api/v1/credit-units/{id}/prices/{currency}`: api path removed without deprecation
* **api:** `DELETE /api/v1/custom-property-definitions/{id}`: api path removed without deprecation
* **api:** `DELETE /api/v1/customers/{id_or_alias}`: api path removed without deprecation
* **api:** `DELETE /api/v1/entitlements/{entitlement_id}`: api path removed without deprecation
* **api:** `DELETE /api/v1/oauth-apps/{id}`: api path removed without deprecation
* **api:** `DELETE /api/v1/plans/versions/{plan_version_id}/minimum`: api path removed without deprecation
* **api:** `DELETE /api/v1/webhooks/endpoints/{endpoint_id}`: api path removed without deprecation
* **api:** `GET /api/v1/addons`: api path removed without deprecation
* **api:** `GET /api/v1/addons/{addon_id}`: api path removed without deprecation
* **api:** 90 more breaking changes

### Features

* **api:** `DELETE /api/v1/connected-accounts/{id}`: api path removed without deprecation ([da3ba1f](https://github.com/meteroid-oss/meteroid-node/commit/da3ba1fd02e5b825b9928d56c287d433d2f3e2ae))
* **api:** `DELETE /api/v1/credit-units/{id}/prices/{currency}`: api path removed without deprecation ([da3ba1f](https://github.com/meteroid-oss/meteroid-node/commit/da3ba1fd02e5b825b9928d56c287d433d2f3e2ae))
* **api:** `DELETE /api/v1/custom-property-definitions/{id}`: api path removed without deprecation ([da3ba1f](https://github.com/meteroid-oss/meteroid-node/commit/da3ba1fd02e5b825b9928d56c287d433d2f3e2ae))
* **api:** `DELETE /api/v1/customers/{id_or_alias}`: api path removed without deprecation ([da3ba1f](https://github.com/meteroid-oss/meteroid-node/commit/da3ba1fd02e5b825b9928d56c287d433d2f3e2ae))
* **api:** `DELETE /api/v1/entitlements/{entitlement_id}`: api path removed without deprecation ([da3ba1f](https://github.com/meteroid-oss/meteroid-node/commit/da3ba1fd02e5b825b9928d56c287d433d2f3e2ae))
* **api:** `DELETE /api/v1/oauth-apps/{id}`: api path removed without deprecation ([da3ba1f](https://github.com/meteroid-oss/meteroid-node/commit/da3ba1fd02e5b825b9928d56c287d433d2f3e2ae))
* **api:** `DELETE /api/v1/plans/versions/{plan_version_id}/minimum`: api path removed without deprecation ([da3ba1f](https://github.com/meteroid-oss/meteroid-node/commit/da3ba1fd02e5b825b9928d56c287d433d2f3e2ae))
* **api:** `DELETE /api/v1/webhooks/endpoints/{endpoint_id}`: api path removed without deprecation ([da3ba1f](https://github.com/meteroid-oss/meteroid-node/commit/da3ba1fd02e5b825b9928d56c287d433d2f3e2ae))
* **api:** `GET /api/v1/addons/{addon_id}`: api path removed without deprecation ([da3ba1f](https://github.com/meteroid-oss/meteroid-node/commit/da3ba1fd02e5b825b9928d56c287d433d2f3e2ae))
* **api:** `GET /api/v1/addons`: api path removed without deprecation ([da3ba1f](https://github.com/meteroid-oss/meteroid-node/commit/da3ba1fd02e5b825b9928d56c287d433d2f3e2ae))
* **api:** 90 more breaking changes ([da3ba1f](https://github.com/meteroid-oss/meteroid-node/commit/da3ba1fd02e5b825b9928d56c287d433d2f3e2ae))
* **api:** update SDKs to Meteroid API v2 2026-12-04 ([#35](https://github.com/meteroid-oss/meteroid-node/issues/35)) ([da3ba1f](https://github.com/meteroid-oss/meteroid-node/commit/da3ba1fd02e5b825b9928d56c287d433d2f3e2ae))
* **api:** update the API definitions ([da3ba1f](https://github.com/meteroid-oss/meteroid-node/commit/da3ba1fd02e5b825b9928d56c287d433d2f3e2ae))

## [0.32.0](https://github.com/meteroid-oss/meteroid-node/compare/v0.31.7...v0.32.0) (2026-12-03)


### ⚠ BREAKING CHANGES

* **api:** update SDKs to meteroid 0.1.0 ([#32](https://github.com/meteroid-oss/meteroid-node/issues/32))
* **api:** `GET /api/v1/addons`: added `#/components/schemas/ResetPeriod, subschema #2` to the `data/items/entitlements/items/value/oneOf[#/components/schemas/MeteredEntitlementValue]/reset_period` response property `oneOf` list for the response status `200`
* **api:** `GET /api/v1/addons/{addon_id}`: added `#/components/schemas/ResetPeriod, subschema #2` to the `entitlements/items/value/oneOf[#/components/schemas/MeteredEntitlementValue]/reset_period` response property `oneOf` list for the response status `200`
* **api:** `GET /api/v1/customers/{id_or_alias}/budgets`: api path removed without deprecation
* **api:** `GET /api/v1/customers/{id_or_alias}/entitlements`: added `#/components/schemas/AppCountedEffectiveEntitlementValue, #/components/schemas/CreditBalanceEffectiveEntitlementValue, #/components/schemas/NotEntitledEffectiveEntitlementValue` to the `data/items/value` response property `oneOf` list for the response status `200`
* **api:** `GET /api/v1/entitlements/{entitlement_id}`: added `#/components/schemas/ResetPeriod, subschema #2` to the `value/oneOf[#/components/schemas/MeteredEntitlementValue]/reset_period` response property `oneOf` list for the response status `200`
* **api:** `GET /api/v1/features`: the response property `data/items/feature_type` became optional for the status `200`
* **api:** `GET /api/v1/features`: added `#/components/schemas/FeatureType, subschema #2` to the `data/items/feature_type` response property `oneOf` list for the response status `200`
* **api:** `GET /api/v1/features`: added `#/components/schemas/ResetPeriod, subschema #2` to the `data/items/entitlement/oneOf[#/components/schemas/Entitlement]/value/oneOf[#/components/schemas/MeteredEntitlementValue]/reset_period` response property `oneOf` list for the response status `200`
* **api:** `GET /api/v1/features/{id_or_code}`: the response property `feature_type` became optional for the status `200`
* **api:** `GET /api/v1/features/{id_or_code}`: added `#/components/schemas/FeatureType, subschema #2` to the `feature_type` response property `oneOf` list for the response status `200`
* **api:** 54 more breaking changes

### Features

* **api:** `GET /api/v1/addons/{addon_id}`: added `#/components/schemas/ResetPeriod, subschema [#2](https://github.com/meteroid-oss/meteroid-node/issues/2)` to the `entitlements/items/value/oneOf[#/components/schemas/MeteredEntitlementValue]/reset_period` response property `oneOf` list for the response status `200` ([8b937a3](https://github.com/meteroid-oss/meteroid-node/commit/8b937a329feebbead210d7119da6a4e86bd4e47c))
* **api:** `GET /api/v1/addons`: added `#/components/schemas/ResetPeriod, subschema [#2](https://github.com/meteroid-oss/meteroid-node/issues/2)` to the `data/items/entitlements/items/value/oneOf[#/components/schemas/MeteredEntitlementValue]/reset_period` response property `oneOf` list for the response status `200` ([8b937a3](https://github.com/meteroid-oss/meteroid-node/commit/8b937a329feebbead210d7119da6a4e86bd4e47c))
* **api:** `GET /api/v1/customers/{id_or_alias}/budgets`: api path removed without deprecation ([8b937a3](https://github.com/meteroid-oss/meteroid-node/commit/8b937a329feebbead210d7119da6a4e86bd4e47c))
* **api:** `GET /api/v1/customers/{id_or_alias}/entitlements`: added `#/components/schemas/AppCountedEffectiveEntitlementValue, #/components/schemas/CreditBalanceEffectiveEntitlementValue, #/components/schemas/NotEntitledEffectiveEntitlementValue` to the `data/items/value` response property `oneOf` list for the response status `200` ([8b937a3](https://github.com/meteroid-oss/meteroid-node/commit/8b937a329feebbead210d7119da6a4e86bd4e47c))
* **api:** `GET /api/v1/entitlements/{entitlement_id}`: added `#/components/schemas/ResetPeriod, subschema [#2](https://github.com/meteroid-oss/meteroid-node/issues/2)` to the `value/oneOf[#/components/schemas/MeteredEntitlementValue]/reset_period` response property `oneOf` list for the response status `200` ([8b937a3](https://github.com/meteroid-oss/meteroid-node/commit/8b937a329feebbead210d7119da6a4e86bd4e47c))
* **api:** `GET /api/v1/features/{id_or_code}`: added `#/components/schemas/FeatureType, subschema [#2](https://github.com/meteroid-oss/meteroid-node/issues/2)` to the `feature_type` response property `oneOf` list for the response status `200` ([8b937a3](https://github.com/meteroid-oss/meteroid-node/commit/8b937a329feebbead210d7119da6a4e86bd4e47c))
* **api:** `GET /api/v1/features/{id_or_code}`: the response property `feature_type` became optional for the status `200` ([8b937a3](https://github.com/meteroid-oss/meteroid-node/commit/8b937a329feebbead210d7119da6a4e86bd4e47c))
* **api:** `GET /api/v1/features`: added `#/components/schemas/FeatureType, subschema [#2](https://github.com/meteroid-oss/meteroid-node/issues/2)` to the `data/items/feature_type` response property `oneOf` list for the response status `200` ([8b937a3](https://github.com/meteroid-oss/meteroid-node/commit/8b937a329feebbead210d7119da6a4e86bd4e47c))
* **api:** `GET /api/v1/features`: added `#/components/schemas/ResetPeriod, subschema [#2](https://github.com/meteroid-oss/meteroid-node/issues/2)` to the `data/items/entitlement/oneOf[#/components/schemas/Entitlement]/value/oneOf[#/components/schemas/MeteredEntitlementValue]/reset_period` response property `oneOf` list for the response status `200` ([8b937a3](https://github.com/meteroid-oss/meteroid-node/commit/8b937a329feebbead210d7119da6a4e86bd4e47c))
* **api:** `GET /api/v1/features`: the response property `data/items/feature_type` became optional for the status `200` ([8b937a3](https://github.com/meteroid-oss/meteroid-node/commit/8b937a329feebbead210d7119da6a4e86bd4e47c))
* **api:** 54 more breaking changes ([8b937a3](https://github.com/meteroid-oss/meteroid-node/commit/8b937a329feebbead210d7119da6a4e86bd4e47c))
* **api:** update `DELETE /api/v1/connected-accounts/{id}` and 6967 more ([8b937a3](https://github.com/meteroid-oss/meteroid-node/commit/8b937a329feebbead210d7119da6a4e86bd4e47c))
* **api:** update SDKs to meteroid 0.1.0 ([#32](https://github.com/meteroid-oss/meteroid-node/issues/32)) ([8b937a3](https://github.com/meteroid-oss/meteroid-node/commit/8b937a329feebbead210d7119da6a4e86bd4e47c))

## [0.31.7](https://github.com/meteroid-oss/meteroid-node/compare/v0.31.6...v0.31.7) (2026-11-25)


### Features

* **api:** update `GET /api/v1/licenses`, `GET /api/v1/licenses/{license_id}`, `POST /api/v1/licenses`, `POST /api/v1/licenses/{license_id}/revoke` ([6a40529](https://github.com/meteroid-oss/meteroid-node/commit/6a4052981fe5c645a3ae34003e3d96ba3538c6a4))
* **api:** update SDKs to meteroid 0.1.0 ([#29](https://github.com/meteroid-oss/meteroid-node/issues/29)) ([6a40529](https://github.com/meteroid-oss/meteroid-node/commit/6a4052981fe5c645a3ae34003e3d96ba3538c6a4))

## [0.31.6](https://github.com/meteroid-oss/meteroid-node/compare/v0.31.5...v0.31.6) (2026-11-23)


### Features

* **api:** add `POST /api/v1/events/{event_id}/amend`, `POST /api/v1/events/{event_id}/void` ([73f313e](https://github.com/meteroid-oss/meteroid-node/commit/73f313e3b228c0797ad3817abf87f6b2b5a9fe0e))
* **api:** update `GET /api/v1/invoices`, `GET /api/v1/invoices/{invoice_id}`, `PATCH /api/v1/invoices/{invoice_id}/custom-properties`, `POST /api/v1/invoices/{invoice_id}/refresh` ([73f313e](https://github.com/meteroid-oss/meteroid-node/commit/73f313e3b228c0797ad3817abf87f6b2b5a9fe0e))
* **api:** update SDKs to meteroid 0.1.0 ([#27](https://github.com/meteroid-oss/meteroid-node/issues/27)) ([73f313e](https://github.com/meteroid-oss/meteroid-node/commit/73f313e3b228c0797ad3817abf87f6b2b5a9fe0e))

## [0.31.5](https://github.com/meteroid-oss/meteroid-node/compare/v0.31.4...v0.31.5) (2026-11-22)


### Features

* **api:** update `GET /api/v1/subscriptions/{subscription_id}`, `PATCH /api/v1/subscriptions/{subscription_id}`, `POST /api/v1/subscriptions`, `POST /api/v1/subscriptions/{subscription_id}/cancel` ([b23ca14](https://github.com/meteroid-oss/meteroid-node/commit/b23ca14b86011a06bc66234060d7c25c3e5fdeaf))
* **api:** update SDKs to meteroid 0.1.0 ([#25](https://github.com/meteroid-oss/meteroid-node/issues/25)) ([b23ca14](https://github.com/meteroid-oss/meteroid-node/commit/b23ca14b86011a06bc66234060d7c25c3e5fdeaf))

## [0.31.4](https://github.com/meteroid-oss/meteroid-node/compare/v0.31.3...v0.31.4) (2026-11-22)


### Features

* **api:** add `POST /api/v1/invoices/{invoice_id}/mark-paid`, `POST /api/v1/invoices/{invoice_id}/mark-uncollectible`, `POST /api/v1/invoices/{invoice_id}/payments`, `POST /api/v1/invoices/{invoice_id}/payments/{transaction_id}/reverse` ([6f2f071](https://github.com/meteroid-oss/meteroid-node/commit/6f2f0719bc706b0667c8e53a41d79f0d199a7691))
* **api:** update `GET /api/v1/credit-notes`, `GET /api/v1/credit-notes/{credit_note_id}`, `GET /api/v1/invoices`, `GET /api/v1/invoices/{invoice_id}`, `GET /api/v1/metrics/{metric_id}` and 11 more ([6f2f071](https://github.com/meteroid-oss/meteroid-node/commit/6f2f0719bc706b0667c8e53a41d79f0d199a7691))
* **api:** update SDKs to meteroid 0.1.0 ([#23](https://github.com/meteroid-oss/meteroid-node/issues/23)) ([6f2f071](https://github.com/meteroid-oss/meteroid-node/commit/6f2f0719bc706b0667c8e53a41d79f0d199a7691))

## [0.31.3](https://github.com/meteroid-oss/meteroid-node/compare/v0.31.2...v0.31.3) (2026-11-13)


### Features

* **api:** update `GET /api/v1/licenses`, `GET /api/v1/licenses/{license_id}`, `POST /api/v1/licenses`, `POST /api/v1/licenses/{license_id}/revoke` ([36e520b](https://github.com/meteroid-oss/meteroid-node/commit/36e520b6100a9015109ab04d286e73e496cb9534))
* **api:** update SDKs to meteroid 0.1.0 ([#21](https://github.com/meteroid-oss/meteroid-node/issues/21)) ([36e520b](https://github.com/meteroid-oss/meteroid-node/commit/36e520b6100a9015109ab04d286e73e496cb9534))

## [0.31.2](https://github.com/meteroid-oss/meteroid-node/compare/v0.31.1...v0.31.2) (2026-11-06)


### Features

* **api:** update `GET /api/v1/usage/customer/{customer_id}/costs`, `GET /api/v1/usage/customer/{customer_id}/events`, `GET /api/v1/usage/subscription/{subscription_id}/costs`, `GET /api/v1/usage/subscription/{subscription_id}/events`, `POST webhook:payment.failed` and 5 more ([a0a6e26](https://github.com/meteroid-oss/meteroid-node/commit/a0a6e2696e0496c3ad8a7aef02dc4018fda1e476))
* **api:** update SDKs to meteroid 0.1.0 ([#19](https://github.com/meteroid-oss/meteroid-node/issues/19)) ([a0a6e26](https://github.com/meteroid-oss/meteroid-node/commit/a0a6e2696e0496c3ad8a7aef02dc4018fda1e476))

## [0.31.1](https://github.com/meteroid-oss/meteroid-node/compare/v0.31.0...v0.31.1) (2026-10-30)


### Features

* **api:** add `GET /api/v1/licenses`, `GET /api/v1/licenses/{license_id}`, `GET /api/v1/licenses/{license_id}/activation-code`, `GET /api/v1/licensing/signing-keys`, `POST /api/v1/licenses` and 2 more ([6e5d84d](https://github.com/meteroid-oss/meteroid-node/commit/6e5d84ddb15250d4e81bc1c0c5e4466e4b90eb92))
* **api:** update `GET /api/v1/plans`, `GET /api/v1/plans/{plan_id}`, `PATCH /api/v1/plans/{plan_id}`, `POST /api/v1/custom-property-definitions`, `POST /api/v1/plans` and 3 more ([6e5d84d](https://github.com/meteroid-oss/meteroid-node/commit/6e5d84ddb15250d4e81bc1c0c5e4466e4b90eb92))
* **api:** update SDKs to meteroid 0.1.0 ([#17](https://github.com/meteroid-oss/meteroid-node/issues/17)) ([6e5d84d](https://github.com/meteroid-oss/meteroid-node/commit/6e5d84ddb15250d4e81bc1c0c5e4466e4b90eb92))

## [0.31.0](https://github.com/meteroid-oss/meteroid-node/compare/v0.30.1...v0.31.0) (2026-10-28)


### ⚠ BREAKING CHANGES

* **api:** update SDKs to meteroid 0.1.0 ([#15](https://github.com/meteroid-oss/meteroid-node/issues/15))
* **api:** `GET /api/v1/coupons`: added `#/components/schemas/CreditDiscount` to the `data/items/discount` response property `oneOf` list for the response status `200`
* **api:** `GET /api/v1/coupons/{coupon_id}`: added `#/components/schemas/CreditDiscount` to the `discount` response property `oneOf` list for the response status `200`
* **api:** `GET /api/v1/plans`: added `#/components/schemas/CreditPlanFee` to the `data/items/price_components/items/fee/oneOf[#/components/schemas/Fee]/` response property `oneOf` list for the response status `200`
* **api:** `GET /api/v1/plans/{plan_id}`: added `#/components/schemas/CreditPlanFee` to the `price_components/items/fee/oneOf[#/components/schemas/Fee]/` response property `oneOf` list for the response status `200`
* **api:** `GET /api/v1/products`: added `#/components/schemas/CreditFeeStructure` to the `data/items/fee_structure` response property `oneOf` list for the response status `200`
* **api:** `GET /api/v1/products/{product_id}`: added `#/components/schemas/CreditFeeStructure` to the `fee_structure` response property `oneOf` list for the response status `200`
* **api:** `GET /api/v1/subscriptions/{subscription_id}`: added `#/components/schemas/CreditDiscount` to the `applied_coupons/items/coupon/discount` response property `oneOf` list for the response status `200`
* **api:** `GET /api/v1/subscriptions/{subscription_id}`: added `#/components/schemas/CreditFee` to the `add_ons/items/fee` response property `oneOf` list for the response status `200`
* **api:** `GET /api/v1/subscriptions/{subscription_id}`: added `#/components/schemas/CreditFee` to the `components/items/fee` response property `oneOf` list for the response status `200`
* **api:** `PATCH /api/v1/coupons/{coupon_id}`: added the new required request property `discount/oneOf[#/components/schemas/CouponDiscount]/oneOf[#/components/schemas/FixedDiscount]/type`
* **api:** 90 more breaking changes

### Features

* **api:** `GET /api/v1/coupons/{coupon_id}`: added `#/components/schemas/CreditDiscount` to the `discount` response property `oneOf` list for the response status `200` ([ca1faf5](https://github.com/meteroid-oss/meteroid-node/commit/ca1faf51872216120ee345823490251c9417278e))
* **api:** `GET /api/v1/coupons`: added `#/components/schemas/CreditDiscount` to the `data/items/discount` response property `oneOf` list for the response status `200` ([ca1faf5](https://github.com/meteroid-oss/meteroid-node/commit/ca1faf51872216120ee345823490251c9417278e))
* **api:** `GET /api/v1/plans/{plan_id}`: added `#/components/schemas/CreditPlanFee` to the `price_components/items/fee/oneOf[#/components/schemas/Fee]/` response property `oneOf` list for the response status `200` ([ca1faf5](https://github.com/meteroid-oss/meteroid-node/commit/ca1faf51872216120ee345823490251c9417278e))
* **api:** `GET /api/v1/plans`: added `#/components/schemas/CreditPlanFee` to the `data/items/price_components/items/fee/oneOf[#/components/schemas/Fee]/` response property `oneOf` list for the response status `200` ([ca1faf5](https://github.com/meteroid-oss/meteroid-node/commit/ca1faf51872216120ee345823490251c9417278e))
* **api:** `GET /api/v1/products/{product_id}`: added `#/components/schemas/CreditFeeStructure` to the `fee_structure` response property `oneOf` list for the response status `200` ([ca1faf5](https://github.com/meteroid-oss/meteroid-node/commit/ca1faf51872216120ee345823490251c9417278e))
* **api:** `GET /api/v1/products`: added `#/components/schemas/CreditFeeStructure` to the `data/items/fee_structure` response property `oneOf` list for the response status `200` ([ca1faf5](https://github.com/meteroid-oss/meteroid-node/commit/ca1faf51872216120ee345823490251c9417278e))
* **api:** `GET /api/v1/subscriptions/{subscription_id}`: added `#/components/schemas/CreditDiscount` to the `applied_coupons/items/coupon/discount` response property `oneOf` list for the response status `200` ([ca1faf5](https://github.com/meteroid-oss/meteroid-node/commit/ca1faf51872216120ee345823490251c9417278e))
* **api:** `GET /api/v1/subscriptions/{subscription_id}`: added `#/components/schemas/CreditFee` to the `add_ons/items/fee` response property `oneOf` list for the response status `200` ([ca1faf5](https://github.com/meteroid-oss/meteroid-node/commit/ca1faf51872216120ee345823490251c9417278e))
* **api:** `GET /api/v1/subscriptions/{subscription_id}`: added `#/components/schemas/CreditFee` to the `components/items/fee` response property `oneOf` list for the response status `200` ([ca1faf5](https://github.com/meteroid-oss/meteroid-node/commit/ca1faf51872216120ee345823490251c9417278e))
* **api:** `PATCH /api/v1/coupons/{coupon_id}`: added the new required request property `discount/oneOf[#/components/schemas/CouponDiscount]/oneOf[#/components/schemas/FixedDiscount]/type` ([ca1faf5](https://github.com/meteroid-oss/meteroid-node/commit/ca1faf51872216120ee345823490251c9417278e))
* **api:** 90 more breaking changes ([ca1faf5](https://github.com/meteroid-oss/meteroid-node/commit/ca1faf51872216120ee345823490251c9417278e))
* **api:** update SDKs to meteroid 0.1.0 ([#15](https://github.com/meteroid-oss/meteroid-node/issues/15)) ([ca1faf5](https://github.com/meteroid-oss/meteroid-node/commit/ca1faf51872216120ee345823490251c9417278e))
* **api:** update the API definitions ([ca1faf5](https://github.com/meteroid-oss/meteroid-node/commit/ca1faf51872216120ee345823490251c9417278e))

## [0.30.1](https://github.com/meteroid-oss/meteroid-node/compare/v0.30.0...v0.30.1) (2026-10-16)


### Bug Fixes

* **api:** update SDKs to meteroid 0.1.0 ([#13](https://github.com/meteroid-oss/meteroid-node/issues/13)) ([f258652](https://github.com/meteroid-oss/meteroid-node/commit/f258652c293931c1ab7a6900e804b5e488af3d5c))

## [0.30.0](https://github.com/meteroid-oss/meteroid-node/compare/v0.29.0...v0.30.0) (2026-10-09)


### ⚠ BREAKING CHANGES

* **api:** update SDKs to meteroid 0.1.0 ([#11](https://github.com/meteroid-oss/meteroid-node/issues/11))
* **api:** `POST /api/v1/events/ingest`: the `events/items/timestamp` request property `type/format` changed from `string` to `string, null/date-time`

### Features

* **api:** `POST /api/v1/events/ingest`: the `events/items/timestamp` request property `type/format` changed from `string` to `string, null/date-time` ([dff2efa](https://github.com/meteroid-oss/meteroid-node/commit/dff2efa9a63d399202799958aa0ba9636d4b045c))
* **api:** add `DELETE /api/v1/webhooks/endpoints/{endpoint_id}` ([dff2efa](https://github.com/meteroid-oss/meteroid-node/commit/dff2efa9a63d399202799958aa0ba9636d4b045c))
* **api:** update `GET /api/v1/plans` and 1029 more ([dff2efa](https://github.com/meteroid-oss/meteroid-node/commit/dff2efa9a63d399202799958aa0ba9636d4b045c))
* **api:** update SDKs to meteroid 0.1.0 ([#11](https://github.com/meteroid-oss/meteroid-node/issues/11)) ([dff2efa](https://github.com/meteroid-oss/meteroid-node/commit/dff2efa9a63d399202799958aa0ba9636d4b045c))

## [0.29.0](https://github.com/meteroid-oss/meteroid-node/compare/v0.28.0...v0.29.0) (2026-10-08)


### ⚠ BREAKING CHANGES

* **api:** update SDKs to meteroid 0.1.0 ([#9](https://github.com/meteroid-oss/meteroid-node/issues/9))

### Features

* **api:** update SDKs to meteroid 0.1.0 ([#9](https://github.com/meteroid-oss/meteroid-node/issues/9)) ([9d6644c](https://github.com/meteroid-oss/meteroid-node/commit/9d6644c088878d9f8140c7173915b12903f5f05b))

## [0.28.0](https://github.com/meteroid-oss/meteroid-node/compare/v0.27.1...v0.28.0) (2026-10-07)


### ⚠ BREAKING CHANGES

* **api:** update SDKs to meteroid 0.1.0 ([#7](https://github.com/meteroid-oss/meteroid-node/issues/7))

### Features

* **api:** update SDKs to meteroid 0.1.0 ([#7](https://github.com/meteroid-oss/meteroid-node/issues/7)) ([b9575cf](https://github.com/meteroid-oss/meteroid-node/commit/b9575cffa93e0e0639d53bdc7c9483d8cff39ce5))

## [0.27.1](https://github.com/meteroid-oss/meteroid-node/compare/v0.27.0...v0.27.1) (2026-10-06)


### Bug Fixes

* **api:** update SDKs to meteroid 0.1.0 ([#3](https://github.com/meteroid-oss/meteroid-node/issues/3)) ([620141f](https://github.com/meteroid-oss/meteroid-node/commit/620141f49c82ab3a335cb58e80a64388b779ab4a))

## [0.27.0](https://github.com/meteroid-oss/meteroid-node/compare/v0.1.0...v0.27.0) (2026-10-06)


### Features

* **api:** update SDKs to meteroid 0.1.0 ([#1](https://github.com/meteroid-oss/meteroid-node/issues/1)) ([3f723bb](https://github.com/meteroid-oss/meteroid-node/commit/3f723bb302536a48adbbd2aaeb3c18c1339f0569))


### Bug Fixes

* publish the package as @meteroid/node ([78dd79e](https://github.com/meteroid-oss/meteroid-node/commit/78dd79ef6c7c5ea4246c4d13b116d8639b655301))
