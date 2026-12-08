// this file is @generated

import {
  type CreateResourceType,
  CreateResourceTypeSerializer,
} from "../models/createResourceType.js";
import { type ResourceType, ResourceTypeSerializer } from "../models/resourceType.js";
import {
  type ResourceTypeList,
  ResourceTypeListSerializer,
} from "../models/resourceTypeList.js";
import {
  type UpdateResourceType,
  UpdateResourceTypeSerializer,
} from "../models/updateResourceType.js";
import type { APIPromise } from "../apiPromise.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `list`. */
export interface ResourceTypesListOptions {
  /** Archived types too. */
  includeArchived?: boolean | undefined;
}

/** The query and header parameters of `create`. */
export interface ResourceTypesCreateOptions {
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
export interface ResourceTypesArchiveOptions {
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
export interface ResourceTypesUnarchiveOptions {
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
 * The resource types operations, reached through the client's `resourceTypes`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class ResourceTypes {
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /**
   * List resource types
   *
   * The tenant's resource types, by code; archived ones only with `include_archived`. A tenant
   * has few, so the list is not paged.
   */
  public list(
    options?: ResourceTypesListOptions,
    requestOptions?: RequestOptions
  ): APIPromise<ResourceTypeList> {
    const request = new MeteroidRequest("GET", "/api/v2/resource-types");

    request.setQueryParam("include_archived", options?.includeArchived);
    return request.send(
      this.requestCtx,
      ResourceTypeListSerializer.parse,
      requestOptions
    );
  }

  /**
   * Create a resource type
   *
   * A type of what customers have several of, with the keys identifying one (unique across the
   * tenant's types: one another type holds is `409 key_taken`) and its attributes' closed lists
   * of values. Its code is immutable.
   */
  public create(
    createResourceType: CreateResourceType,
    options?: ResourceTypesCreateOptions,
    requestOptions?: RequestOptions
  ): APIPromise<ResourceType> {
    const request = new MeteroidRequest("POST", "/api/v2/resource-types");

    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    request.setBody(CreateResourceTypeSerializer.serialize(createResourceType));
    return request.send(this.requestCtx, ResourceTypeSerializer.parse, requestOptions);
  }

  /**
   * Get a resource type
   *
   * A resource type, by id or code, archived or not.
   */
  public retrieve(
    idOrCode: string,
    requestOptions?: RequestOptions
  ): APIPromise<ResourceType> {
    const request = new MeteroidRequest("GET", "/api/v2/resource-types/{id_or_code}");

    request.setPathParam("id_or_code", idOrCode);
    return request.send(this.requestCtx, ResourceTypeSerializer.parse, requestOptions);
  }

  /**
   * Update a resource type
   *
   * A merge patch: its names, keys and attributes, each list replaced whole. Keys are checked as
   * on create; removing an attribute value a resource or a row's condition uses is refused, the
   * uses listed.
   */
  public update(
    idOrCode: string,
    updateResourceType: UpdateResourceType,
    requestOptions?: RequestOptions
  ): APIPromise<ResourceType> {
    const request = new MeteroidRequest("PATCH", "/api/v2/resource-types/{id_or_code}");

    request.setPathParam("id_or_code", idOrCode);
    request.setBody(UpdateResourceTypeSerializer.serialize(updateResourceType));
    return request.send(this.requestCtx, ResourceTypeSerializer.parse, requestOptions);
  }

  /**
   * Archive a resource type
   *
   * It still resolves in checks, its resources and rows keep working; it takes no new resource
   * nor row.
   */
  public archive(
    idOrCode: string,
    options?: ResourceTypesArchiveOptions,
    requestOptions?: RequestOptions
  ): APIPromise<ResourceType> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/resource-types/{id_or_code}/archive"
    );

    request.setPathParam("id_or_code", idOrCode);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(this.requestCtx, ResourceTypeSerializer.parse, requestOptions);
  }

  /**
   * Unarchive a resource type
   *
   * It takes new resources and rows again.
   */
  public unarchive(
    idOrCode: string,
    options?: ResourceTypesUnarchiveOptions,
    requestOptions?: RequestOptions
  ): APIPromise<ResourceType> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/resource-types/{id_or_code}/unarchive"
    );

    request.setPathParam("id_or_code", idOrCode);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(this.requestCtx, ResourceTypeSerializer.parse, requestOptions);
  }
}
