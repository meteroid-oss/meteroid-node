// this file is @generated

import {
  type CreateCustomer,
  CreateCustomerSerializer,
} from "../models/createCustomer.js";
import {
  type CreatePortalToken,
  CreatePortalTokenSerializer,
} from "../models/createPortalToken.js";
import { type Customer, CustomerSerializer } from "../models/customer.js";
import { type CustomerList, CustomerListSerializer } from "../models/customerList.js";
import type { Order } from "../models/order.js";
import {
  type PaymentMethodOptionList,
  PaymentMethodOptionListSerializer,
} from "../models/paymentMethodOptionList.js";
import {
  type PaymentMethodSetup,
  PaymentMethodSetupSerializer,
} from "../models/paymentMethodSetup.js";
import {
  type PaymentMethodSetupInput,
  PaymentMethodSetupInputSerializer,
} from "../models/paymentMethodSetupInput.js";
import { type PortalToken, PortalTokenSerializer } from "../models/portalToken.js";
import {
  type UpdateCustomer,
  UpdateCustomerSerializer,
} from "../models/updateCustomer.js";
import { CustomersPaymentMethods } from "./customersPaymentMethods.js";
import type { APIPromise } from "../apiPromise.js";
import { PagePromise } from "../pagination.js";
import {
  MeteroidRequest,
  type MeteroidRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `list`. */
export interface CustomersListOptions {
  /** Matched anywhere in the name, the external id or the email, ignoring case. */
  search?: string | undefined;
  /** The archived customers too; `false` by default. */
  includeArchived?: boolean | undefined;
  /**
   * Only those changed after this moment (RFC 3339), to sync changes since a last read. A
   * change can commit under a time earlier than one already read: ask from the latest
   * `updated_at` read minus 5 minutes, and skip what reads again unchanged.
   */
  updatedAfter?: Date | undefined;
  /** Only those created after this moment (RFC 3339). */
  createdAfter?: Date | undefined;
  /** Only those created before this moment (RFC 3339). */
  createdBefore?: Date | undefined;
  /** How many items, 1 to 100; 20 by default. */
  limit?: number | undefined;
  /** The `next_cursor` of the previous page; omit it for the first page. Send it back as is, with the same filters and `order`: pages never repeat or skip an item as the list changes. A cursor from another list is refused (`422 validation_failed`, `invalid` at `after`). */
  after?: string | undefined;
  /** `desc`, newest first (the default), or `asc`, oldest first. */
  order?: Order | undefined;
}

/** The query and header parameters of `create`. */
export interface CustomersCreateOptions {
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
export interface CustomersArchiveOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey?: string | undefined;
}

/** The query and header parameters of `createPaymentMethodSetup`. */
export interface CustomersCreatePaymentMethodSetupOptions {
  /**
   * Makes a retry safe on operations whose `x-idempotency` is `required` (`400 idempotency_key_required` without it) or `optional`. Kept 24 hours.
   * - Same key and request: the first response is replayed (`Idempotent-Replayed: true`), or `409 idempotency_response_not_kept` if it was not kept (it held a secret, or was larger than 512 KB); read the resource by the problem's `id`.
   * - Same key, other request: `422 idempotency_key_reused`.
   * - First still running: `409 idempotency_request_in_progress`.
   * - First applied, response lost: `409 idempotency_response_lost`; read the resource.
   */
  idempotencyKey?: string | undefined;
}

/** The query and header parameters of `createPortalToken`. */
export interface CustomersCreatePortalTokenOptions {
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
export interface CustomersUnarchiveOptions {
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
 * The customers operations, reached through the client's `customers`, or on their own
 * from `createMeteroidContext(options)`, which bundles no other API.
 */
export class Customers {
  private _paymentMethods?: CustomersPaymentMethods;
  public constructor(private readonly requestCtx: MeteroidRequestContext) {}

  /** The payment methods operations. */
  public get paymentMethods(): CustomersPaymentMethods {
    this._paymentMethods ??= new CustomersPaymentMethods(this.requestCtx);
    return this._paymentMethods;
  }

  /**
   * List customers
   *
   * The tenant's live customers, newest first unless `order=asc`, paged by cursor; the archived
   * ones too with `include_archived=true`.
   *
   * Await it for the first page: the response body, its properties read on the page, with
   * `items`, `hasNextPage()`, `getNextPage()` and `iterPages()`. Or iterate it with `for await`
   * over every item of every page, fetched on demand.
   */
  public list(
    options?: CustomersListOptions,
    requestOptions?: RequestOptions
  ): PagePromise<CustomerList, Customer> {
    return new PagePromise<CustomerList, Customer>(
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
    options?: CustomersListOptions,
    requestOptions?: RequestOptions
  ): APIPromise<CustomerList> {
    const request = new MeteroidRequest("GET", "/api/v2/customers");

    request.setQueryParam("search", options?.search);
    request.setQueryParam("include_archived", options?.includeArchived);
    request.setQueryParam("updated_after", options?.updatedAfter);
    request.setQueryParam("created_after", options?.createdAfter);
    request.setQueryParam("created_before", options?.createdBefore);
    request.setQueryParam("limit", options?.limit);
    request.setQueryParam("after", options?.after);
    request.setQueryParam("order", options?.order);
    return request.send(this.requestCtx, CustomerListSerializer.parse, requestOptions);
  }

  /**
   * Create a customer
   *
   * Answers the customer created. A company needs a `name`; an individual a `first_name`, a
   * `last_name` and a billing country, its `name` made of them. `currency` is one of the
   * tenant's, else set by the customer's first subscription, invoice or wallet credit, and fixed
   * once it has one of them; the invoicing entity is the tenant's default unless `invoicing.entity` names
   * another. An `external_id` another customer has is refused (`409 code_taken` at `/external_id`).
   * With `signup`, the customer is subscribed to a product family's sign-up plan in the same
   * transaction: a plan that cannot sign it up refuses the customer too (`422` under `/signup`).
   */
  public create(
    createCustomer: CreateCustomer,
    options?: CustomersCreateOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Customer> {
    const request = new MeteroidRequest("POST", "/api/v2/customers");

    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    request.setBody(CreateCustomerSerializer.serialize(createCustomer));
    return request.send(this.requestCtx, CustomerSerializer.parse, requestOptions);
  }

  /**
   * Get a customer
   *
   * By id or external id; an archived one too.
   */
  public retrieve(
    idOrExternalId: string,
    requestOptions?: RequestOptions
  ): APIPromise<Customer> {
    const request = new MeteroidRequest("GET", "/api/v2/customers/{id_or_external_id}");

    request.setPathParam("id_or_external_id", idOrExternalId);
    return request.send(this.requestCtx, CustomerSerializer.parse, requestOptions);
  }

  /**
   * Update a customer
   *
   * A JSON merge patch of the customer as written (`POST /customers`): a field left out is
   * unchanged, `null` clears it, an object (an address, `tax`, `invoicing`,
   * `custom_properties`) is merged field by field and a list is replaced.
   */
  public update(
    idOrExternalId: string,
    updateCustomer: UpdateCustomer,
    requestOptions?: RequestOptions
  ): APIPromise<Customer> {
    const request = new MeteroidRequest("PATCH", "/api/v2/customers/{id_or_external_id}");

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setBody(UpdateCustomerSerializer.serialize(updateCustomer));
    return request.send(this.requestCtx, CustomerSerializer.parse, requestOptions);
  }

  /**
   * Archive a customer
   *
   * Nothing linked to it is deleted. A customer with a subscription that is active, in trial or
   * waiting for its activation is refused: cancel them first.
   */
  public archive(
    idOrExternalId: string,
    options?: CustomersArchiveOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Customer> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/customers/{id_or_external_id}/archive"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(this.requestCtx, CustomerSerializer.parse, requestOptions);
  }

  /**
   * List a customer's payment method options
   *
   * The payment methods the customer may set up with `POST …/payment-method-setups`, per the
   * providers of their invoicing entity.
   */
  public listPaymentMethodOptions(
    idOrExternalId: string,
    requestOptions?: RequestOptions
  ): APIPromise<PaymentMethodOptionList> {
    const request = new MeteroidRequest(
      "GET",
      "/api/v2/customers/{id_or_external_id}/payment-method-options"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    return request.send(
      this.requestCtx,
      PaymentMethodOptionListSerializer.parse,
      requestOptions
    );
  }

  /**
   * Start a payment method set-up
   *
   * The page to send the customer's browser to, to add a card or a direct debit mandate from your
   * own UI. They come back to `return_url`.
   */
  public createPaymentMethodSetup(
    idOrExternalId: string,
    paymentMethodSetupInput: PaymentMethodSetupInput,
    options?: CustomersCreatePaymentMethodSetupOptions,
    requestOptions?: RequestOptions
  ): APIPromise<PaymentMethodSetup> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/customers/{id_or_external_id}/payment-method-setups"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    request.setBody(PaymentMethodSetupInputSerializer.serialize(paymentMethodSetupInput));
    return request.send(
      this.requestCtx,
      PaymentMethodSetupSerializer.parse,
      requestOptions
    );
  }

  /**
   * Issue a portal token
   *
   * A token opening the customer portal, or reading the customer's billing state from a browser
   * with the read scope. The body may be left out: a day, every scope.
   */
  public createPortalToken(
    idOrExternalId: string,
    createPortalToken: CreatePortalToken,
    options?: CustomersCreatePortalTokenOptions,
    requestOptions?: RequestOptions
  ): APIPromise<PortalToken> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/customers/{id_or_external_id}/portal-token"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    request.setBody(CreatePortalTokenSerializer.serialize(createPortalToken));
    return request.send(this.requestCtx, PortalTokenSerializer.parse, requestOptions);
  }

  /**
   * Restore an archived customer
   *
   * Brings the customer back into lists and new uses, and answers it. Restoring a live customer
   * changes nothing.
   */
  public unarchive(
    idOrExternalId: string,
    options?: CustomersUnarchiveOptions,
    requestOptions?: RequestOptions
  ): APIPromise<Customer> {
    const request = new MeteroidRequest(
      "POST",
      "/api/v2/customers/{id_or_external_id}/unarchive"
    );

    request.setPathParam("id_or_external_id", idOrExternalId);
    request.setHeaderParam("Idempotency-Key", options?.idempotencyKey);
    return request.send(this.requestCtx, CustomerSerializer.parse, requestOptions);
  }
}
