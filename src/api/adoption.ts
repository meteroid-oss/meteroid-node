// this file is @generated

import type { AdoptionAccount } from "../models/adoptionAccount.js";
import {
  type AdoptionAccountList,
  AdoptionAccountListSerializer,
} from "../models/adoptionAccountList.js";
import {
  type CustomerAdoption,
  CustomerAdoptionSerializer,
} from "../models/customerAdoption.js";
import {
  type ReportMilestone,
  ReportMilestoneSerializer,
} from "../models/reportMilestone.js";
import {
  type ReportedMilestone,
  ReportedMilestoneSerializer,
} from "../models/reportedMilestone.js";
import type { APIPromise } from "../apiPromise.js";
import { PagePromise } from "../pagination.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `listAccounts`. */
export interface AdoptionListAccountsOptions {
  /** `in_progress`, `stalled` or `completed`, comma separated; every status when left out. */
  status?: string | undefined;
  /** Stall reasons, comma separated. */
  reason?: string | undefined;
  /** Customers created in the last N days; all time when left out. */
  createdWithinDays?: number | undefined;
  /** `self_serve`, `sales`, `partner` or `unknown`, comma separated. */
  motion?: string | undefined;
  /** Sources recorded on the first touch, comma separated. */
  source?: string | undefined;
  /** Campaigns recorded on the first touch, comma separated. */
  campaign?: string | undefined;
  /** Plan ids of the current subscription, comma separated. */
  plan?: string | undefined;
  /** Owner user ids, comma separated. */
  owner?: string | undefined;
  /** Matches the name or the external id. */
  search?: string | undefined;
  /**
   * `value` (money at stake first, the default), `days_stuck`, `created` or `name`. `created`
   * and `name` keep their order between the hourly recomputations, for syncing.
   */
  sort?: string | undefined;
  /** 1 to 1000; 100 by default. */
  limit?: number | undefined;
  /** The `next_cursor` of the previous page; omit it for the first page. Send it back as is, with the same filters and `order`: pages never repeat or skip an item as the list changes. A cursor from another list is refused (`422 validation_failed`, `invalid` at `after`). */
  after?: string | undefined;
}

/** The query and header parameters of `reportMilestone`. */
export interface AdoptionReportMilestoneOptions {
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
 * The adoption operations, reached through the client's `adoption`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class Adoption {
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /**
   * List adoption accounts
   *
   * Plan feature.
   *
   * Customers on their way to their first payment, the money at stake first: the chase list.
   * Recomputed hourly. Needs Analytics.
   *
   * Await it for the first page: the response body, its properties read on the page, with
   * `items`, `hasNextPage()`, `getNextPage()` and `iterPages()`. Or iterate it with `for await`
   * over every item of every page, fetched on demand.
   */
  public listAccounts(
    options?: AdoptionListAccountsOptions,
    requestOptions?: RequestOptions
  ): PagePromise<AdoptionAccountList, AdoptionAccount> {
    return new PagePromise<AdoptionAccountList, AdoptionAccount>(
      {
        style: "cursor",
        items: (page) => page.data,
        hasMore: (page) => page.hasMore,
        nextCursor: (page) => page.nextCursor,
        fetch: (cursor) =>
          this.#listAccounts(
            cursor === undefined ? options : { ...options, after: cursor },
            requestOptions
          ),
      },
      options?.after
    );
  }

  #listAccounts(
    options?: AdoptionListAccountsOptions,
    requestOptions?: RequestOptions
  ): APIPromise<AdoptionAccountList> {
    const request = new MeteroidRequest("GET", "/api/v2/adoption/accounts");

    request.setQueryParam("status", options?.status);
    request.setQueryParam("reason", options?.reason);
    request.setQueryParam("created_within_days", options?.createdWithinDays);
    request.setQueryParam("motion", options?.motion);
    request.setQueryParam("source", options?.source);
    request.setQueryParam("campaign", options?.campaign);
    request.setQueryParam("plan", options?.plan);
    request.setQueryParam("owner", options?.owner);
    request.setQueryParam("search", options?.search);
    request.setQueryParam("sort", options?.sort);
    request.setQueryParam("limit", options?.limit);
    request.setQueryParam("after", options?.after);
    return request.send(
      this.requestCtx,
      AdoptionAccountListSerializer.parse,
      requestOptions
    );
  }

  /**
   * Get a customer's adoption
   *
   * Plan feature.
   *
   * Its status on the way to its first payment, why it is stalled, and every milestone of your
   * adoption definition with when it was reached. Recomputed hourly. Needs Analytics.
   */
  public retrieve(
    idOrExternalId: string,
    requestOptions?: RequestOptions
  ): APIPromise<CustomerAdoption> {
    const request = new MeteroidRequest(
      "GET",
      "/api/v2/customers/{id_or_external_id}/adoption"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    return request.send(
      this.requestCtx,
      CustomerAdoptionSerializer.parse,
      requestOptions
    );
  }

  /**
   * Report a milestone
   *
   * Plan feature.
   *
   * Records the first time the customer reached one of your `reported` milestones. A repeat
   * keeps the first stamp and answers `200` with it; a new stamp answers `201`.
   */
  public reportMilestone(
    idOrExternalId: string,
    reportMilestone: ReportMilestone,
    options?: AdoptionReportMilestoneOptions,
    requestOptions?: RequestOptions
  ): APIPromise<ReportedMilestone> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/customers/{id_or_external_id}/milestones"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    request.setBody(ReportMilestoneSerializer.serialize(reportMilestone));
    return request.send(
      this.requestCtx,
      ReportedMilestoneSerializer.parse,
      requestOptions
    );
  }

  /**
   * Remove a reported milestone
   *
   * Plan feature.
   *
   * Deletes a stamp sent by mistake; the customer's state follows on the next hourly pass.
   * Usage milestones are derived from events and cannot be removed this way.
   */
  public deleteMilestone(
    idOrExternalId: string,
    code: string,
    requestOptions?: RequestOptions
  ): APIPromise<void> {
    const request = new MeteroidRequest(
      "DELETE",
      "/api/v2/customers/{id_or_external_id}/milestones/{code}"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setPathParam("code", code);
    return request.sendNoResponseBody(this.requestCtx, requestOptions);
  }
}
