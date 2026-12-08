// this file is @generated

import { type PricingPage, PricingPageSerializer } from "../models/pricingPage.js";
import type { APIPromise } from "../apiPromise.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `retrieve`. */
export interface PricingPagesRetrieveOptions {
  /** A currency the ladder is sold in; the default when left out or not sold in. */
  currency?: string | undefined;
  /** An option alias of the page's switch; the first when left out or not on it. */
  option?: string | undefined;
}

/**
 * The pricing pages operations, reached through the client's `pricingPages`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class PricingPages {
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /**
   * Get a pricing page
   *
   * The product family's self-serve ladder priced in one currency and one option, card by card.
   * A plan is on it once it has a `listing.self_serve_rank` (`PATCH /api/v2/plans/{id}`), a
   * published version and is not archived; one with no price in the page's currency is left out,
   * unless sales-led. With no plan ranked, `cards` is empty.
   */
  public retrieve(
    family: string,
    options?: PricingPagesRetrieveOptions,
    requestOptions?: RequestOptions
  ): APIPromise<PricingPage> {
    const request = new MeteroidRequest("GET", "/api/v2/pricing-pages/{family}");

    request.setPathParam("family", family);
    request.setQueryParam("currency", options?.currency);
    request.setQueryParam("option", options?.option);
    return request.send(this.requestCtx, PricingPageSerializer.parse, requestOptions);
  }
}
