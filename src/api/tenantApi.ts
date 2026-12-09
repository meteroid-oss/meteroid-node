// this file is @generated

import { type Tenant, TenantSerializer } from "../models/tenant.js";
import { type UpdateTenant, UpdateTenantSerializer } from "../models/updateTenant.js";
import type { APIPromise } from "../apiPromise.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/**
 * The tenant api operations, reached through the client's `tenantApi`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class TenantApi {
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /**
   * Get the tenant
   *
   * The tenant the credentials act on: its environment, reporting currency and the currencies it
   * bills in.
   */
  public retrieve(requestOptions?: RequestOptions): APIPromise<Tenant> {
    const request = new MeteroidRequest("GET", "/api/v2/tenant");

    return request.send(this.requestCtx, TenantSerializer.parse, requestOptions);
  }

  /**
   * Update the tenant
   *
   * A JSON merge patch: `available_currencies`, replaced whole. A customer in a new currency can
   * be created as soon as it is added.
   */
  public update(
    updateTenant: UpdateTenant,
    requestOptions?: RequestOptions
  ): APIPromise<Tenant> {
    const request = new MeteroidRequest("PATCH", "/api/v2/tenant");

    request.setBody(UpdateTenantSerializer.serialize(updateTenant));
    return request.send(this.requestCtx, TenantSerializer.parse, requestOptions);
  }
}
