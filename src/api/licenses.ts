// this file is @generated

import {
  type ActivationCode,
  ActivationCodeSerializer,
} from "../models/activationCode.js";
import { type CreateLicense, CreateLicenseSerializer } from "../models/createLicense.js";
import {
  type IssuedLicenseResponse,
  IssuedLicenseResponseSerializer,
} from "../models/issuedLicenseResponse.js";
import { type License, LicenseSerializer } from "../models/license.js";
import { type LicenseList, LicenseListSerializer } from "../models/licenseList.js";
import type { LicenseStatus } from "../models/licenseStatus.js";
import {
  type OfflineLicense,
  OfflineLicenseSerializer,
} from "../models/offlineLicense.js";
import type { Order } from "../models/order.js";
import { type RevokeLicense, RevokeLicenseSerializer } from "../models/revokeLicense.js";
import {
  type SignOfflineLicense,
  SignOfflineLicenseSerializer,
} from "../models/signOfflineLicense.js";
import { type SigningKeys, SigningKeysSerializer } from "../models/signingKeys.js";
import type { APIPromise } from "../apiPromise.js";
import { PagePromise } from "../pagination.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `list`. */
export interface LicensesListOptions {
  /** Only the customer's, by id or external id. */
  customer?: string | undefined;
  /** Only those tied to this subscription, by id or external id. */
  subscription?: string | undefined;
  /**
   * Only the licenses in one of these statuses (repeat the parameter for several); every
   * license but the revoked ones when left out.
   */
  status?: LicenseStatus[] | undefined;
  /** How many items, 1 to 100; 20 by default. */
  limit?: number | undefined;
  /** The `next_cursor` of the previous page; omit it for the first page. Send it back as is, with the same filters and `order`: pages never repeat or skip an item as the list changes. A cursor from another list is refused (`422 validation_failed`, `invalid` at `after`). */
  after?: string | undefined;
  /** `desc`, newest first (the default), or `asc`, oldest first. */
  order?: Order | undefined;
}

/** The query and header parameters of `create`. */
export interface LicensesCreateOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey?: string | undefined;
}

/** The query and header parameters of `revoke`. */
export interface LicensesRevokeOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey?: string | undefined;
}

/** The query and header parameters of `signOffline`. */
export interface LicensesSignOfflineOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey?: string | undefined;
}

/**
 * The licenses operations, reached through the client's `licenses`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class Licenses {
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /**
   * List licenses
   *
   * Plan feature.
   *
   * Newest first unless `order=asc`, paged in SQL. Revoked licenses are left out unless asked.
   *
   * Await it for the first page: the response body, its properties read on the page, with
   * `items`, `hasNextPage()`, `getNextPage()` and `iterPages()`. Or iterate it with `for await`
   * over every item of every page, fetched on demand.
   */
  public list(
    options?: LicensesListOptions,
    requestOptions?: RequestOptions
  ): PagePromise<LicenseList, License> {
    return new PagePromise<LicenseList, License>(
      {
        style: "cursor",
        items: (page) => page.data,
        hasMore: (page) => page.hasMore,
        nextCursor: (page) => page.nextCursor,
        fetch: (cursor) =>
          this.#list(
            cursor === undefined ? options : { ...options, after: cursor },
            requestOptions
          ),
      },
      options?.after
    );
  }

  #list(
    options?: LicensesListOptions,
    requestOptions?: RequestOptions
  ): APIPromise<LicenseList> {
    const request = new MeteroidRequest("GET", "/api/v2/licenses");

    request.setQueryParam("customer", options?.customer);
    request.setQueryParam("subscription", options?.subscription);
    request.setExplodedQueryParam("status", options?.status);
    request.setQueryParam("limit", options?.limit);
    request.setQueryParam("after", options?.after);
    request.setQueryParam("order", options?.order);
    return request.send(this.requestCtx, LicenseListSerializer.parse, requestOptions);
  }

  /**
   * Issue a license
   *
   * Plan feature.
   *
   * To a customer, tied to one of its subscriptions or not. Online, it is pending until the
   * installation activates it with the answered code; offline, it is answered signed; ephemeral,
   * its reusable code is answered. The code or the signed license is answered this once: a retry
   * under the same `Idempotency-Key` issues no other license and answers neither.
   */
  public create(
    createLicense: CreateLicense,
    options?: LicensesCreateOptions,
    requestOptions?: RequestOptions
  ): APIPromise<IssuedLicenseResponse> {
    const request = new MeteroidRequest("POST", "/api/v2/licenses");

    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    request.setBody(CreateLicenseSerializer.serialize(createLicense));
    return request.send(
      this.requestCtx,
      IssuedLicenseResponseSerializer.parse,
      requestOptions
    );
  }

  /**
   * Get a license
   *
   * Plan feature.
   *
   * By id, revoked ones included, without its activation code: read it with `GET
   * …/activation-code`.
   */
  public retrieve(id: string, requestOptions?: RequestOptions): APIPromise<License> {
    const request = new MeteroidRequest("GET", "/api/v2/licenses/{id}");

    request.setPathParam("id", id);
    return request.send(this.requestCtx, LicenseSerializer.parse, requestOptions);
  }

  /**
   * Get a license's activation code
   *
   * Plan feature.
   *
   * Until the license is activated or revoked; an ephemeral license's, until it is revoked.
   */
  public retrieveActivationCode(
    id: string,
    requestOptions?: RequestOptions
  ): APIPromise<ActivationCode> {
    const request = new MeteroidRequest("GET", "/api/v2/licenses/{id}/activation-code");

    request.setPathParam("id", id);
    return request.send(this.requestCtx, ActivationCodeSerializer.parse, requestOptions);
  }

  /**
   * Revoke a license
   *
   * Plan feature.
   *
   * It is not renewed again; with `immediately`, the installation drops it on its next refresh.
   * Revoking a revoked license changes nothing, but to stop at once one left to run out. The body
   * is optional.
   */
  public revoke(
    id: string,
    revokeLicense: RevokeLicense,
    options?: LicensesRevokeOptions,
    requestOptions?: RequestOptions
  ): APIPromise<License> {
    const request = new MeteroidRequest("POST", "/api/v2/licenses/{id}/revoke");

    request.setPathParam("id", id);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    request.setBody(RevokeLicenseSerializer.serialize(revokeLicense));
    return request.send(this.requestCtx, LicenseSerializer.parse, requestOptions);
  }

  /**
   * Sign an offline license
   *
   * Plan feature.
   *
   * A long-lived license for an air-gapped installation, signed from an existing license (to
   * renew an offline license before it expires, say). Given an installation id, the license is
   * bound to it; a license bound already is signed for its installation only. Answered this
   * once: a retry under the same `Idempotency-Key` answers no signed license; sign another.
   */
  public signOffline(
    id: string,
    signOfflineLicense: SignOfflineLicense,
    options?: LicensesSignOfflineOptions,
    requestOptions?: RequestOptions
  ): APIPromise<OfflineLicense> {
    const request = new MeteroidRequest("POST", "/api/v2/licenses/{id}/sign-offline");

    request.setPathParam("id", id);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    request.setBody(SignOfflineLicenseSerializer.serialize(signOfflineLicense));
    return request.send(this.requestCtx, OfflineLicenseSerializer.parse, requestOptions);
  }

  /**
   * Get the licensing signing keys
   *
   * Plan feature.
   *
   * The keys licenses are signed with, and the public endpoints installations talk to.
   */
  public listSigningKeys(requestOptions?: RequestOptions): APIPromise<SigningKeys> {
    const request = new MeteroidRequest("GET", "/api/v2/licensing/signing-keys");

    return request.send(this.requestCtx, SigningKeysSerializer.parse, requestOptions);
  }
}
