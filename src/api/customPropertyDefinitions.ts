// this file is @generated

import {
  type CreateCustomPropertyDefinition,
  CreateCustomPropertyDefinitionSerializer,
} from "../models/createCustomPropertyDefinition.js";
import {
  type CustomPropertyDefinition,
  CustomPropertyDefinitionSerializer,
} from "../models/customPropertyDefinition.js";
import {
  type CustomPropertyDefinitionList,
  CustomPropertyDefinitionListSerializer,
} from "../models/customPropertyDefinitionList.js";
import type { CustomPropertyEntity } from "../models/customPropertyEntity.js";
import type { Order } from "../models/order.js";
import {
  type UpdateCustomPropertyDefinition,
  UpdateCustomPropertyDefinitionSerializer,
} from "../models/updateCustomPropertyDefinition.js";
import type { APIPromise } from "../apiPromise.js";
import { PagePromise } from "../pagination.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `list`. */
export interface CustomPropertyDefinitionsListOptions {
  /** Only the definitions of this entity type. */
  entityType?: CustomPropertyEntity | undefined;
  /** Archived definitions too. */
  includeArchived?: boolean | undefined;
  /** How many items, 1 to 100; 20 by default. */
  limit?: number | undefined;
  /** The `next_cursor` of the previous page; omit it for the first page. Send it back as is, with the same filters and `order`: pages never repeat or skip an item as the list changes. A cursor from another list is refused (`422 validation_failed`, `invalid` at `after`). */
  after?: string | undefined;
  /** `desc`, newest first (the default), or `asc`, oldest first. */
  order?: Order | undefined;
}

/** The query and header parameters of `create`. */
export interface CustomPropertyDefinitionsCreateOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey?: string | undefined;
}

/** The query and header parameters of `archive`. */
export interface CustomPropertyDefinitionsArchiveOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey?: string | undefined;
}

/** The query and header parameters of `unarchive`. */
export interface CustomPropertyDefinitionsUnarchiveOptions {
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
 * The custom property definitions operations, reached through the client's `customPropertyDefinitions`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class CustomPropertyDefinitions {
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /**
   * List custom property definitions
   *
   * The tenant's definitions newest first unless `order=asc`, paged by cursor; archived ones left
   * out unless asked.
   *
   * Await it for the first page: the response body, its properties read on the page, with
   * `items`, `hasNextPage()`, `getNextPage()` and `iterPages()`. Or iterate it with `for await`
   * over every item of every page, fetched on demand.
   */
  public list(
    options?: CustomPropertyDefinitionsListOptions,
    requestOptions?: RequestOptions
  ): PagePromise<CustomPropertyDefinitionList, CustomPropertyDefinition> {
    return new PagePromise<CustomPropertyDefinitionList, CustomPropertyDefinition>(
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
    options?: CustomPropertyDefinitionsListOptions,
    requestOptions?: RequestOptions
  ): APIPromise<CustomPropertyDefinitionList> {
    const request = new MeteroidRequest("GET", "/api/v2/custom-property-definitions");

    request.setQueryParam("entity_type", options?.entityType);
    request.setQueryParam("include_archived", options?.includeArchived);
    request.setQueryParam("limit", options?.limit);
    request.setQueryParam("after", options?.after);
    request.setQueryParam("order", options?.order);
    return request.send(
      this.requestCtx,
      CustomPropertyDefinitionListSerializer.parse,
      requestOptions
    );
  }

  /**
   * Create a custom property definition
   *
   * Plan feature.
   *
   * Its key is unique among the live definitions of its entity type; the key, the entity type
   * and the type never change.
   */
  public create(
    createCustomPropertyDefinition: CreateCustomPropertyDefinition,
    options?: CustomPropertyDefinitionsCreateOptions,
    requestOptions?: RequestOptions
  ): APIPromise<CustomPropertyDefinition> {
    const request = new MeteroidRequest("POST", "/api/v2/custom-property-definitions");

    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    request.setBody(
      CreateCustomPropertyDefinitionSerializer.serialize(createCustomPropertyDefinition)
    );
    return request.send(
      this.requestCtx,
      CustomPropertyDefinitionSerializer.parse,
      requestOptions
    );
  }

  /**
   * Get a custom property definition
   *
   * By id; an archived one too.
   */
  public retrieve(
    id: string,
    requestOptions?: RequestOptions
  ): APIPromise<CustomPropertyDefinition> {
    const request = new MeteroidRequest(
      "GET",
      "/api/v2/custom-property-definitions/{id}"
    );

    request.setPathParam("id", id);
    return request.send(
      this.requestCtx,
      CustomPropertyDefinitionSerializer.parse,
      requestOptions
    );
  }

  /**
   * Update a custom property definition
   *
   * Plan feature.
   *
   * A merge patch of its name, description, config, `required`, default value and display order.
   */
  public update(
    id: string,
    updateCustomPropertyDefinition: UpdateCustomPropertyDefinition,
    requestOptions?: RequestOptions
  ): APIPromise<CustomPropertyDefinition> {
    const request = new MeteroidRequest(
      "PATCH",
      "/api/v2/custom-property-definitions/{id}"
    );

    request.setPathParam("id", id);
    request.setBody(
      UpdateCustomPropertyDefinitionSerializer.serialize(updateCustomPropertyDefinition)
    );
    return request.send(
      this.requestCtx,
      CustomPropertyDefinitionSerializer.parse,
      requestOptions
    );
  }

  /**
   * Archive a custom property definition
   *
   * Plan feature.
   *
   * It is no longer checked on writes and its key is free for a new definition; the values
   * resources hold under it are kept. Archiving an archived definition changes nothing.
   */
  public archive(
    id: string,
    options?: CustomPropertyDefinitionsArchiveOptions,
    requestOptions?: RequestOptions
  ): APIPromise<CustomPropertyDefinition> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/custom-property-definitions/{id}/archive"
    );

    request.setPathParam("id", id);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(
      this.requestCtx,
      CustomPropertyDefinitionSerializer.parse,
      requestOptions
    );
  }

  /**
   * Restore an archived custom property definition
   *
   * Plan feature.
   *
   * Checked on writes again. Refused while another live definition of its entity type holds its
   * key. Restoring a live definition changes nothing.
   */
  public unarchive(
    id: string,
    options?: CustomPropertyDefinitionsUnarchiveOptions,
    requestOptions?: RequestOptions
  ): APIPromise<CustomPropertyDefinition> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/custom-property-definitions/{id}/unarchive"
    );

    request.setPathParam("id", id);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(
      this.requestCtx,
      CustomPropertyDefinitionSerializer.parse,
      requestOptions
    );
  }
}
