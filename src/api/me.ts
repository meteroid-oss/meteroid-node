// this file is @generated

import { type Caller, CallerSerializer } from "../models/caller.js";
import type { APIPromise } from "../apiPromise.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/**
 * The me operations, reached through the client's `me`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class Me {
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /**
   * Get the calling credentials
   *
   * What the key of the request is: its tenant (environment and currency), its organization and
   * the key itself (never its secret), and the instance serving it (edition and license). A first
   * call to check a key works; a restricted key reads it too.
   */
  public retrieve(requestOptions?: RequestOptions): APIPromise<Caller> {
    const request = new MeteroidRequest("GET", "/api/v2/me");

    return request.send(this.requestCtx, CallerSerializer.parse, requestOptions);
  }
}
