// this file is @generated
import { AddOns } from "./api/addOns.js";
import { Adoption } from "./api/adoption.js";
import { Ai } from "./api/ai.js";
import { CancellationFlow } from "./api/cancellationFlow.js";
import { CheckoutSessions } from "./api/checkoutSessions.js";
import { ConnectedAccounts } from "./api/connectedAccounts.js";
import { Coupons } from "./api/coupons.js";
import { CreditNotes } from "./api/creditNotes.js";
import { CreditUnits } from "./api/creditUnits.js";
import { Credits } from "./api/credits.js";
import { CustomPropertyDefinitions } from "./api/customPropertyDefinitions.js";
import { Customers } from "./api/customers.js";
import { Entitlements } from "./api/entitlements.js";
import { Events } from "./api/events.js";
import { FeatureRequests } from "./api/featureRequests.js";
import { Features } from "./api/features.js";
import { Invoices } from "./api/invoices.js";
import { InvoicingEntities } from "./api/invoicingEntities.js";
import { Licenses } from "./api/licenses.js";
import { ManagedQuantities } from "./api/managedQuantities.js";
import { Me } from "./api/me.js";
import { Metrics } from "./api/metrics.js";
import { OauthApps } from "./api/oauthApps.js";
import { Offers } from "./api/offers.js";
import { Plans } from "./api/plans.js";
import { PricingPages } from "./api/pricingPages.js";
import { ProductFamilies } from "./api/productFamilies.js";
import { Products } from "./api/products.js";
import { Quotes } from "./api/quotes.js";
import { RateCards } from "./api/rateCards.js";
import { ResourceTypes } from "./api/resourceTypes.js";
import { Resources } from "./api/resources.js";
import { Rollouts } from "./api/rollouts.js";
import { SpendLimits } from "./api/spendLimits.js";
import { Subscriptions } from "./api/subscriptions.js";
import { TenantApi } from "./api/tenantApi.js";
import { Usage } from "./api/usage.js";
import { Webhooks } from "./api/webhooks.js";
import type { Security, SecurityScheme } from "./auth.js";
import type { Middleware } from "./middleware.js";
import { readEnv, type MeteroidRequestContext } from "./request.js";
import {
  MeteroidError,
  APIError,
  BadRequestError,
  AuthenticationError,
  PermissionDeniedError,
  NotFoundError,
  ConflictError,
  UnprocessableEntityError,
  RateLimitError,
  InternalServerError,
  APIConnectionError,
  APIConnectionTimeoutError,
  APIUserAbortError,
  APIDecodeError,
} from "./apiErrors.js";
import { ProblemSerializer } from "./models/problem.js";

export {
  MeteroidError,
  APIError,
  BadRequestError,
  AuthenticationError,
  PermissionDeniedError,
  NotFoundError,
  ConflictError,
  UnprocessableEntityError,
  RateLimitError,
  InternalServerError,
  APIConnectionError,
  APIConnectionTimeoutError,
  APIUserAbortError,
  APIDecodeError,
} from "./apiErrors.js";
/** The error bodies the API declares, `APIError.error` once parsed. */
export type MeteroidErrorBody = import("./models/problem.js").Problem;
export type { Middleware } from "./middleware.js";
export type { TokenRequest } from "./auth.js";
export { parseJson, stringifyJson } from "./json.js";
export { expandableId } from "./unions.js";
export {
  LIB_VERSION,
  type RequestOptions,
  type MeteroidRequestContext,
} from "./request.js";
export { APIPromise } from "./apiPromise.js";
export { Page, PagePromise } from "./pagination.js";
export { BinaryResponse, EventStream, Stream } from "./streaming.js";
export type { WithResponse } from "./apiPromise.js";
export * from "./webhook.js";
export * from "./models/index.js";
export type { SseEvent, Upload, UploadBody } from "./streaming.js";

export { AddOns } from "./api/addOns.js";
export type { AddOnsListOptions } from "./api/addOns.js";
export type { AddOnsCreateOptions } from "./api/addOns.js";
export type { AddOnsArchiveOptions } from "./api/addOns.js";
export type { AddOnsUnarchiveOptions } from "./api/addOns.js";
export { Adoption } from "./api/adoption.js";
export type { AdoptionListAccountsOptions } from "./api/adoption.js";
export type { AdoptionReportMilestoneOptions } from "./api/adoption.js";
export { Ai } from "./api/ai.js";
export type { AiIngestLitellmLogsOptions } from "./api/ai.js";
export type { AiExportTracesOptions } from "./api/ai.js";
export { CancellationFlow } from "./api/cancellationFlow.js";
export type { CancellationFlowAcceptOfferOptions } from "./api/cancellationFlow.js";
export type { CancellationFlowConfirmOptions } from "./api/cancellationFlow.js";
export type { CancellationFlowSubmitReasonOptions } from "./api/cancellationFlow.js";
export type { CancellationFlowStartOptions } from "./api/cancellationFlow.js";
export { CancellationFlowRetentionOffers } from "./api/cancellationFlowRetentionOffers.js";
export type { CancellationFlowRetentionOffersListOptions } from "./api/cancellationFlowRetentionOffers.js";
export type { CancellationFlowRetentionOffersCreateOptions } from "./api/cancellationFlowRetentionOffers.js";
export type { CancellationFlowRetentionOffersArchiveOptions } from "./api/cancellationFlowRetentionOffers.js";
export { CancellationFlowRetentionReasons } from "./api/cancellationFlowRetentionReasons.js";
export type { CancellationFlowRetentionReasonsListOptions } from "./api/cancellationFlowRetentionReasons.js";
export type { CancellationFlowRetentionReasonsCreateOptions } from "./api/cancellationFlowRetentionReasons.js";
export type { CancellationFlowRetentionReasonsReorderOptions } from "./api/cancellationFlowRetentionReasons.js";
export type { CancellationFlowRetentionReasonsArchiveOptions } from "./api/cancellationFlowRetentionReasons.js";
export { CheckoutSessions } from "./api/checkoutSessions.js";
export type { CheckoutSessionsListOptions } from "./api/checkoutSessions.js";
export type { CheckoutSessionsCreateOptions } from "./api/checkoutSessions.js";
export type { CheckoutSessionsCancelOptions } from "./api/checkoutSessions.js";
export type { CheckoutSessionsCompleteOptions } from "./api/checkoutSessions.js";
export { ConnectedAccounts } from "./api/connectedAccounts.js";
export type { ConnectedAccountsListOptions } from "./api/connectedAccounts.js";
export type { ConnectedAccountsCreateOptions } from "./api/connectedAccounts.js";
export type { ConnectedAccountsCreateOnboardingLinkOptions } from "./api/connectedAccounts.js";
export { Coupons } from "./api/coupons.js";
export type { CouponsListOptions } from "./api/coupons.js";
export type { CouponsCreateOptions } from "./api/coupons.js";
export type { CouponsArchiveOptions } from "./api/coupons.js";
export type { CouponsDisableOptions } from "./api/coupons.js";
export type { CouponsEnableOptions } from "./api/coupons.js";
export type { CouponsUnarchiveOptions } from "./api/coupons.js";
export { CreditNotes } from "./api/creditNotes.js";
export type { CreditNotesListOptions } from "./api/creditNotes.js";
export type { CreditNotesCreateOptions } from "./api/creditNotes.js";
export type { CreditNotesFinalizeOptions } from "./api/creditNotes.js";
export type { CreditNotesVoidOptions } from "./api/creditNotes.js";
export { CreditUnits } from "./api/creditUnits.js";
export type { CreditUnitsListOptions } from "./api/creditUnits.js";
export type { CreditUnitsCreateOptions } from "./api/creditUnits.js";
export type { CreditUnitsArchiveOptions } from "./api/creditUnits.js";
export type { CreditUnitsUnarchiveOptions } from "./api/creditUnits.js";
export { Credits } from "./api/credits.js";
export type { CreditsListLedgerOptions } from "./api/credits.js";
export type { CreditsCreateTopUpOptions } from "./api/credits.js";
export { CreditsGrants } from "./api/creditsGrants.js";
export type { CreditsGrantsListOptions } from "./api/creditsGrants.js";
export type { CreditsGrantsCreateOptions } from "./api/creditsGrants.js";
export { CreditsWallets } from "./api/creditsWallets.js";
export type { CreditsWalletsCheckOptions } from "./api/creditsWallets.js";
export { CustomPropertyDefinitions } from "./api/customPropertyDefinitions.js";
export type { CustomPropertyDefinitionsListOptions } from "./api/customPropertyDefinitions.js";
export type { CustomPropertyDefinitionsCreateOptions } from "./api/customPropertyDefinitions.js";
export type { CustomPropertyDefinitionsArchiveOptions } from "./api/customPropertyDefinitions.js";
export type { CustomPropertyDefinitionsUnarchiveOptions } from "./api/customPropertyDefinitions.js";
export { Customers } from "./api/customers.js";
export type { CustomersListOptions } from "./api/customers.js";
export type { CustomersCreateOptions } from "./api/customers.js";
export type { CustomersArchiveOptions } from "./api/customers.js";
export type { CustomersCreatePaymentMethodSetupOptions } from "./api/customers.js";
export type { CustomersCreatePortalTokenOptions } from "./api/customers.js";
export type { CustomersUnarchiveOptions } from "./api/customers.js";
export { CustomersPaymentMethods } from "./api/customersPaymentMethods.js";
export type { CustomersPaymentMethodsListOptions } from "./api/customersPaymentMethods.js";
export { Entitlements } from "./api/entitlements.js";
export type { EntitlementsListForCustomerOptions } from "./api/entitlements.js";
export type { EntitlementsRetrieveForCustomerOptions } from "./api/entitlements.js";
export type { EntitlementsCheckByQueryOptions } from "./api/entitlements.js";
export type { EntitlementsReportUsageOptions } from "./api/entitlements.js";
export type { EntitlementsListHistoryOptions } from "./api/entitlements.js";
export { EntitlementsOverrides } from "./api/entitlementsOverrides.js";
export type { EntitlementsOverridesListOptions } from "./api/entitlementsOverrides.js";
export type { EntitlementsOverridesCreateOptions } from "./api/entitlementsOverrides.js";
export { Events } from "./api/events.js";
export type { EventsIngestOptions } from "./api/events.js";
export type { EventsIngestSegmentOptions } from "./api/events.js";
export type { EventsAmendOptions } from "./api/events.js";
export type { EventsVoidOptions } from "./api/events.js";
export { FeatureRequests } from "./api/featureRequests.js";
export type { FeatureRequestsListOptions } from "./api/featureRequests.js";
export type { FeatureRequestsCreateOptions } from "./api/featureRequests.js";
export type { FeatureRequestsAcceptOptions } from "./api/featureRequests.js";
export type { FeatureRequestsDeclineOptions } from "./api/featureRequests.js";
export { Features } from "./api/features.js";
export type { FeaturesListOptions } from "./api/features.js";
export type { FeaturesCreateOptions } from "./api/features.js";
export type { FeaturesArchiveOptions } from "./api/features.js";
export type { FeaturesDisableOptions } from "./api/features.js";
export type { FeaturesEnableOptions } from "./api/features.js";
export type { FeaturesUnarchiveOptions } from "./api/features.js";
export { Invoices } from "./api/invoices.js";
export type { InvoicesListOptions } from "./api/invoices.js";
export type { InvoicesCreateOptions } from "./api/invoices.js";
export type { InvoicesFinalizeOptions } from "./api/invoices.js";
export type { InvoicesMarkPaidOptions } from "./api/invoices.js";
export type { InvoicesMarkUncollectibleOptions } from "./api/invoices.js";
export type { InvoicesRefreshOptions } from "./api/invoices.js";
export type { InvoicesVoidOptions } from "./api/invoices.js";
export { InvoicesPayments } from "./api/invoicesPayments.js";
export type { InvoicesPaymentsCreateOptions } from "./api/invoicesPayments.js";
export type { InvoicesPaymentsReverseOptions } from "./api/invoicesPayments.js";
export { InvoicingEntities } from "./api/invoicingEntities.js";
export type { InvoicingEntitiesListOptions } from "./api/invoicingEntities.js";
export { Licenses } from "./api/licenses.js";
export type { LicensesListOptions } from "./api/licenses.js";
export type { LicensesCreateOptions } from "./api/licenses.js";
export type { LicensesRevokeOptions } from "./api/licenses.js";
export type { LicensesSignOfflineOptions } from "./api/licenses.js";
export { ManagedQuantities } from "./api/managedQuantities.js";
export type { ManagedQuantitiesListOptions } from "./api/managedQuantities.js";
export type { ManagedQuantitiesCreateOptions } from "./api/managedQuantities.js";
export type { ManagedQuantitiesArchiveOptions } from "./api/managedQuantities.js";
export type { ManagedQuantitiesUnarchiveOptions } from "./api/managedQuantities.js";
export { Me } from "./api/me.js";
export { Metrics } from "./api/metrics.js";
export type { MetricsListOptions } from "./api/metrics.js";
export type { MetricsCreateOptions } from "./api/metrics.js";
export type { MetricsArchiveOptions } from "./api/metrics.js";
export type { MetricsUnarchiveOptions } from "./api/metrics.js";
export { OauthApps } from "./api/oauthApps.js";
export type { OauthAppsListOptions } from "./api/oauthApps.js";
export type { OauthAppsCreateOptions } from "./api/oauthApps.js";
export type { OauthAppsRotateSecretOptions } from "./api/oauthApps.js";
export { Offers } from "./api/offers.js";
export type { OffersListOptions } from "./api/offers.js";
export type { OffersCreateOptions } from "./api/offers.js";
export type { OffersArchiveOptions } from "./api/offers.js";
export type { OffersUnarchiveOptions } from "./api/offers.js";
export { Plans } from "./api/plans.js";
export type { PlansListOptions } from "./api/plans.js";
export type { PlansCreateOptions } from "./api/plans.js";
export type { PlansRetrieveOptions } from "./api/plans.js";
export type { PlansArchiveOptions } from "./api/plans.js";
export type { PlansUnarchiveOptions } from "./api/plans.js";
export type { PlansListVersionsOptions } from "./api/plans.js";
export { PlansDraft } from "./api/plansDraft.js";
export type { PlansDraftPublishOptions } from "./api/plansDraft.js";
export { PlansEntitlements } from "./api/plansEntitlements.js";
export type { PlansEntitlementsListOptions } from "./api/plansEntitlements.js";
export type { PlansEntitlementsCreateOptions } from "./api/plansEntitlements.js";
export { PricingPages } from "./api/pricingPages.js";
export type { PricingPagesRetrieveOptions } from "./api/pricingPages.js";
export { ProductFamilies } from "./api/productFamilies.js";
export type { ProductFamiliesListOptions } from "./api/productFamilies.js";
export type { ProductFamiliesCreateOptions } from "./api/productFamilies.js";
export type { ProductFamiliesArchiveOptions } from "./api/productFamilies.js";
export type { ProductFamiliesUnarchiveOptions } from "./api/productFamilies.js";
export { Products } from "./api/products.js";
export type { ProductsListOptions } from "./api/products.js";
export type { ProductsCreateOptions } from "./api/products.js";
export type { ProductsArchiveOptions } from "./api/products.js";
export type { ProductsUnarchiveOptions } from "./api/products.js";
export { Quotes } from "./api/quotes.js";
export type { QuotesListOptions } from "./api/quotes.js";
export type { QuotesCreateOptions } from "./api/quotes.js";
export type { QuotesAcceptOptions } from "./api/quotes.js";
export type { QuotesCancelOptions } from "./api/quotes.js";
export type { QuotesConvertOptions } from "./api/quotes.js";
export type { QuotesDuplicateOptions } from "./api/quotes.js";
export type { QuotesSendOptions } from "./api/quotes.js";
export { RateCards } from "./api/rateCards.js";
export type { RateCardsListOptions } from "./api/rateCards.js";
export type { RateCardsCreateOptions } from "./api/rateCards.js";
export type { RateCardsRetrieveOptions } from "./api/rateCards.js";
export type { RateCardsArchiveOptions } from "./api/rateCards.js";
export type { RateCardsListChangesOptions } from "./api/rateCards.js";
export type { RateCardsUpdateRatesOptions } from "./api/rateCards.js";
export type { RateCardsUnarchiveOptions } from "./api/rateCards.js";
export { ResourceTypes } from "./api/resourceTypes.js";
export type { ResourceTypesListOptions } from "./api/resourceTypes.js";
export type { ResourceTypesCreateOptions } from "./api/resourceTypes.js";
export type { ResourceTypesArchiveOptions } from "./api/resourceTypes.js";
export type { ResourceTypesUnarchiveOptions } from "./api/resourceTypes.js";
export { Resources } from "./api/resources.js";
export type { ResourcesListOptions } from "./api/resources.js";
export type { ResourcesArchiveOptions } from "./api/resources.js";
export type { ResourcesUnarchiveOptions } from "./api/resources.js";
export { Rollouts } from "./api/rollouts.js";
export type { RolloutsListOptions } from "./api/rollouts.js";
export type { RolloutsCreateOptions } from "./api/rollouts.js";
export type { RolloutsCancelOptions } from "./api/rollouts.js";
export type { RolloutsScheduleOptions } from "./api/rollouts.js";
export type { RolloutsListSubscriptionsOptions } from "./api/rollouts.js";
export { SpendLimits } from "./api/spendLimits.js";
export type { SpendLimitsListOptions } from "./api/spendLimits.js";
export type { SpendLimitsCreateOptions } from "./api/spendLimits.js";
export type { SpendLimitsArchiveOptions } from "./api/spendLimits.js";
export type { SpendLimitsUnarchiveOptions } from "./api/spendLimits.js";
export { Subscriptions } from "./api/subscriptions.js";
export type { SubscriptionsListOptions } from "./api/subscriptions.js";
export type { SubscriptionsCreateOptions } from "./api/subscriptions.js";
export type { SubscriptionsActivateOptions } from "./api/subscriptions.js";
export type { SubscriptionsCancelOptions } from "./api/subscriptions.js";
export type { SubscriptionsRevokeCancellationOptions } from "./api/subscriptions.js";
export type { SubscriptionsEndGrantOptions } from "./api/subscriptions.js";
export type { SubscriptionsApplyOfferOptions } from "./api/subscriptions.js";
export { SubscriptionsAmendments } from "./api/subscriptionsAmendments.js";
export type { SubscriptionsAmendmentsCreateOptions } from "./api/subscriptionsAmendments.js";
export { SubscriptionsCoupons } from "./api/subscriptionsCoupons.js";
export type { SubscriptionsCouponsRedeemOptions } from "./api/subscriptionsCoupons.js";
export type { SubscriptionsCouponsEndOptions } from "./api/subscriptionsCoupons.js";
export { SubscriptionsEndTermEarly } from "./api/subscriptionsEndTermEarly.js";
export type { SubscriptionsEndTermEarlyCreateOptions } from "./api/subscriptionsEndTermEarly.js";
export { SubscriptionsLevels } from "./api/subscriptionsLevels.js";
export type { SubscriptionsLevelsUpdateOptions } from "./api/subscriptionsLevels.js";
export { SubscriptionsPlanChange } from "./api/subscriptionsPlanChange.js";
export type { SubscriptionsPlanChangeCreateOptions } from "./api/subscriptionsPlanChange.js";
export { SubscriptionsQuantities } from "./api/subscriptionsQuantities.js";
export type { SubscriptionsQuantitiesUpdateOptions } from "./api/subscriptionsQuantities.js";
export { SubscriptionsScheduledChanges } from "./api/subscriptionsScheduledChanges.js";
export { SubscriptionsTimeline } from "./api/subscriptionsTimeline.js";
export type { SubscriptionsTimelineRetrieveOptions } from "./api/subscriptionsTimeline.js";
export type { SubscriptionsTimelineEditOptions } from "./api/subscriptionsTimeline.js";
export { SubscriptionsTrial } from "./api/subscriptionsTrial.js";
export type { SubscriptionsTrialEndOptions } from "./api/subscriptionsTrial.js";
export type { SubscriptionsTrialExtendOptions } from "./api/subscriptionsTrial.js";
export { TenantApi } from "./api/tenantApi.js";
export { Usage } from "./api/usage.js";
export type { UsageRetrieveForCustomerOptions } from "./api/usage.js";
export type { UsageRetrieveUnattributedOptions } from "./api/usage.js";
export type { UsageRetrieveForSubscriptionOptions } from "./api/usage.js";
export type { UsageRetrieveSummaryOptions } from "./api/usage.js";
export { UsageCostsApi } from "./api/usageCostsApi.js";
export type { UsageCostsApiListForCustomerOptions } from "./api/usageCostsApi.js";
export type { UsageCostsApiListForSubscriptionOptions } from "./api/usageCostsApi.js";
export { UsageEvents } from "./api/usageEvents.js";
export type { UsageEventsListForCustomerOptions } from "./api/usageEvents.js";
export type { UsageEventsListForSubscriptionOptions } from "./api/usageEvents.js";
export { Webhooks } from "./api/webhooks.js";
export { WebhooksDeliveries } from "./api/webhooksDeliveries.js";
export type { WebhooksDeliveriesResendOptions } from "./api/webhooksDeliveries.js";
export { WebhooksEndpoints } from "./api/webhooksEndpoints.js";
export type { WebhooksEndpointsListOptions } from "./api/webhooksEndpoints.js";
export type { WebhooksEndpointsCreateOptions } from "./api/webhooksEndpoints.js";
export type { WebhooksEndpointsArchiveOptions } from "./api/webhooksEndpoints.js";
export type { WebhooksEndpointsListDeliveriesOptions } from "./api/webhooksEndpoints.js";
export type { WebhooksEndpointsRotateSecretOptions } from "./api/webhooksEndpoints.js";
export type { WebhooksEndpointsTestOptions } from "./api/webhooksEndpoints.js";
export { WebhooksEvents } from "./api/webhooksEvents.js";
export type { WebhooksEventsListOptions } from "./api/webhooksEvents.js";

export type MeteroidOptions = {
  /**
   * The API key or bearer token sent with every request. Defaults to the `METEROID_API_KEY` environment variable.
   */
  apiKey?: string | null | undefined;
  /**
   * The API server URL. Defaults to the `METEROID_BASE_URL` environment variable, then
   * `https://api.meteroid.com`.
   */
  baseURL?: string | null | undefined;
  /**
   * Time in milliseconds to wait for each attempt to get a response. Default:
   * 60000 (60 seconds); `Infinity` waits forever.
   */
  timeout?: number | undefined;
  /**
   * How many times a failed request is retried: connection errors, timeouts, 408, 429
   * and 5xx responses. Default: 2, or the length of `retryScheduleInMs`.
   */
  maxRetries?: number | undefined;
  /** Headers sent with every request; `null` removes a header the SDK sets. */
  defaultHeaders?: Record<string, string | null | undefined> | undefined;
  /** Query parameters sent with every request. */
  defaultQuery?: Record<string, string | undefined> | undefined;
  /** Custom fetch implementation, for tests or non-standard runtimes. */
  fetch?: typeof fetch | undefined;
  /** Wraps every HTTP attempt: caching, logging, custom headers. */
  middleware?: Middleware[] | undefined;
  /** Write a one-line summary of every request and response to stderr. */
  debug?: boolean | undefined;
  /** Delays in milliseconds before each retry, instead of the default backoff. */
  retryScheduleInMs?: number[] | undefined;
  /**
   * Called before each request for a fresh bearer token, e.g. an OAuth2 access
   * token; once more with `rejected` when the API answers `401` to it, to give a
   * renewed one. Takes precedence over `apiKey`.
   */
  tokenProvider?:
    | ((request: import("./auth.js").TokenRequest) => string | Promise<string>)
    | undefined;
};

const DEFAULT_BASE_URL = "https://api.meteroid.com";
const DEFAULT_TIMEOUT_MS = 60000;

const AUTH: { schemes: Record<string, SecurityScheme>; security: Security } = {
  schemes: {
    bearer_auth: { kind: "bearer" },
  },
  security: [["bearer_auth"]],
}; /**
 * The request context a resource takes, from the client's options: `new Resource(context)` reaches
 * one API without bundling the others. Reads the API key from `METEROID_API_KEY` and the
 * base URL from `METEROID_BASE_URL` unless `options` sets them.
 */
export function createMeteroidContext(
  options: MeteroidOptions = {}
): MeteroidRequestContext {
  const token = options.apiKey ?? readEnv("METEROID_API_KEY");
  const baseUrl = options.baseURL ?? readEnv("METEROID_BASE_URL") ?? DEFAULT_BASE_URL;
  const headers = Object.keys(options.defaultHeaders ?? {}).map((name) =>
    name.toLowerCase()
  );
  if (
    token === undefined &&
    options.tokenProvider === undefined &&
    !headers.includes("authorization")
  ) {
    throw new MeteroidError(
      "Missing API key: pass the `apiKey` option or set the `METEROID_API_KEY` environment variable."
    );
  }
  const ctx: MeteroidRequestContext = {
    auth: AUTH,
    token,
    tokenProvider: options.tokenProvider,

    baseUrl: baseUrl.replace(/\/+$/, ""),
    timeout: options.timeout ?? DEFAULT_TIMEOUT_MS,
    parseError: ProblemSerializer.parse,
    debug: options.debug,
    fetch: options.fetch,
    middleware: options.middleware,
    retryScheduleInMs: options.retryScheduleInMs,
    maxRetries: options.maxRetries,
    defaultHeaders: options.defaultHeaders,
    defaultQuery: options.defaultQuery,
  };
  return ctx;
}

/**
 * Meteroid API client.
 *
 * @example
 * ```typescript
 * const meteroid = new Meteroid({ apiKey: "your-api-key" });
 *
 * // Access the generated resources through the client.
 * ```
 */
export class Meteroid {
  static readonly MeteroidError = MeteroidError;
  static readonly APIError = APIError;
  static readonly BadRequestError = BadRequestError;
  static readonly AuthenticationError = AuthenticationError;
  static readonly PermissionDeniedError = PermissionDeniedError;
  static readonly NotFoundError = NotFoundError;
  static readonly ConflictError = ConflictError;
  static readonly UnprocessableEntityError = UnprocessableEntityError;
  static readonly RateLimitError = RateLimitError;
  static readonly InternalServerError = InternalServerError;
  static readonly APIConnectionError = APIConnectionError;
  static readonly APIConnectionTimeoutError = APIConnectionTimeoutError;
  static readonly APIUserAbortError = APIUserAbortError;
  static readonly APIDecodeError = APIDecodeError;

  private readonly requestCtx: MeteroidRequestContext;
  readonly #options: MeteroidOptions;
  private _addOns?: AddOns;
  private _adoption?: Adoption;
  private _ai?: Ai;
  private _cancellationFlow?: CancellationFlow;
  private _checkoutSessions?: CheckoutSessions;
  private _connectedAccounts?: ConnectedAccounts;
  private _coupons?: Coupons;
  private _creditNotes?: CreditNotes;
  private _creditUnits?: CreditUnits;
  private _credits?: Credits;
  private _customPropertyDefinitions?: CustomPropertyDefinitions;
  private _customers?: Customers;
  private _entitlements?: Entitlements;
  private _events?: Events;
  private _featureRequests?: FeatureRequests;
  private _features?: Features;
  private _invoices?: Invoices;
  private _invoicingEntities?: InvoicingEntities;
  private _licenses?: Licenses;
  private _managedQuantities?: ManagedQuantities;
  private _me?: Me;
  private _metrics?: Metrics;
  private _oauthApps?: OauthApps;
  private _offers?: Offers;
  private _plans?: Plans;
  private _pricingPages?: PricingPages;
  private _productFamilies?: ProductFamilies;
  private _products?: Products;
  private _quotes?: Quotes;
  private _rateCards?: RateCards;
  private _resourceTypes?: ResourceTypes;
  private _resources?: Resources;
  private _rollouts?: Rollouts;
  private _spendLimits?: SpendLimits;
  private _subscriptions?: Subscriptions;
  private _tenantApi?: TenantApi;
  private _usage?: Usage;
  private _webhooks?: Webhooks;

  /**
   * Reads the API key from `METEROID_API_KEY` and the base URL from `METEROID_BASE_URL`
   * unless `options` sets them.
   */
  public constructor(options: MeteroidOptions = {}) {
    this.#options = options;
    this.requestCtx = createMeteroidContext(options);
  }

  /** A client with the options of this one, `options` overriding them. */
  public withOptions(options: Partial<MeteroidOptions>): Meteroid {
    return new Meteroid({ ...this.#options, ...options });
  }

  /** The add ons API. */
  public get addOns(): AddOns {
    this._addOns ??= new AddOns(this.requestCtx);
    return this._addOns;
  }

  /** The adoption API. */
  public get adoption(): Adoption {
    this._adoption ??= new Adoption(this.requestCtx);
    return this._adoption;
  }

  /** The ai API. */
  public get ai(): Ai {
    this._ai ??= new Ai(this.requestCtx);
    return this._ai;
  }

  /** The cancellation flow API. */
  public get cancellationFlow(): CancellationFlow {
    this._cancellationFlow ??= new CancellationFlow(this.requestCtx);
    return this._cancellationFlow;
  }

  /** The checkout sessions API. */
  public get checkoutSessions(): CheckoutSessions {
    this._checkoutSessions ??= new CheckoutSessions(this.requestCtx);
    return this._checkoutSessions;
  }

  /** The connected accounts API. */
  public get connectedAccounts(): ConnectedAccounts {
    this._connectedAccounts ??= new ConnectedAccounts(this.requestCtx);
    return this._connectedAccounts;
  }

  /** The coupons API. */
  public get coupons(): Coupons {
    this._coupons ??= new Coupons(this.requestCtx);
    return this._coupons;
  }

  /** The credit notes API. */
  public get creditNotes(): CreditNotes {
    this._creditNotes ??= new CreditNotes(this.requestCtx);
    return this._creditNotes;
  }

  /** The credit units API. */
  public get creditUnits(): CreditUnits {
    this._creditUnits ??= new CreditUnits(this.requestCtx);
    return this._creditUnits;
  }

  /** The credits API. */
  public get credits(): Credits {
    this._credits ??= new Credits(this.requestCtx);
    return this._credits;
  }

  /** The custom property definitions API. */
  public get customPropertyDefinitions(): CustomPropertyDefinitions {
    this._customPropertyDefinitions ??= new CustomPropertyDefinitions(this.requestCtx);
    return this._customPropertyDefinitions;
  }

  /** The customers API. */
  public get customers(): Customers {
    this._customers ??= new Customers(this.requestCtx);
    return this._customers;
  }

  /** The entitlements API. */
  public get entitlements(): Entitlements {
    this._entitlements ??= new Entitlements(this.requestCtx);
    return this._entitlements;
  }

  /** The events API. */
  public get events(): Events {
    this._events ??= new Events(this.requestCtx);
    return this._events;
  }

  /** The feature requests API. */
  public get featureRequests(): FeatureRequests {
    this._featureRequests ??= new FeatureRequests(this.requestCtx);
    return this._featureRequests;
  }

  /** The features API. */
  public get features(): Features {
    this._features ??= new Features(this.requestCtx);
    return this._features;
  }

  /** The invoices API. */
  public get invoices(): Invoices {
    this._invoices ??= new Invoices(this.requestCtx);
    return this._invoices;
  }

  /** The invoicing entities API. */
  public get invoicingEntities(): InvoicingEntities {
    this._invoicingEntities ??= new InvoicingEntities(this.requestCtx);
    return this._invoicingEntities;
  }

  /** The licenses API. */
  public get licenses(): Licenses {
    this._licenses ??= new Licenses(this.requestCtx);
    return this._licenses;
  }

  /** The managed quantities API. */
  public get managedQuantities(): ManagedQuantities {
    this._managedQuantities ??= new ManagedQuantities(this.requestCtx);
    return this._managedQuantities;
  }

  /** The me API. */
  public get me(): Me {
    this._me ??= new Me(this.requestCtx);
    return this._me;
  }

  /** The metrics API. */
  public get metrics(): Metrics {
    this._metrics ??= new Metrics(this.requestCtx);
    return this._metrics;
  }

  /** The oauth apps API. */
  public get oauthApps(): OauthApps {
    this._oauthApps ??= new OauthApps(this.requestCtx);
    return this._oauthApps;
  }

  /** The offers API. */
  public get offers(): Offers {
    this._offers ??= new Offers(this.requestCtx);
    return this._offers;
  }

  /** The plans API. */
  public get plans(): Plans {
    this._plans ??= new Plans(this.requestCtx);
    return this._plans;
  }

  /** The pricing pages API. */
  public get pricingPages(): PricingPages {
    this._pricingPages ??= new PricingPages(this.requestCtx);
    return this._pricingPages;
  }

  /** The product families API. */
  public get productFamilies(): ProductFamilies {
    this._productFamilies ??= new ProductFamilies(this.requestCtx);
    return this._productFamilies;
  }

  /** The products API. */
  public get products(): Products {
    this._products ??= new Products(this.requestCtx);
    return this._products;
  }

  /** The quotes API. */
  public get quotes(): Quotes {
    this._quotes ??= new Quotes(this.requestCtx);
    return this._quotes;
  }

  /** The rate cards API. */
  public get rateCards(): RateCards {
    this._rateCards ??= new RateCards(this.requestCtx);
    return this._rateCards;
  }

  /** The resource types API. */
  public get resourceTypes(): ResourceTypes {
    this._resourceTypes ??= new ResourceTypes(this.requestCtx);
    return this._resourceTypes;
  }

  /** The resources API. */
  public get resources(): Resources {
    this._resources ??= new Resources(this.requestCtx);
    return this._resources;
  }

  /** The rollouts API. */
  public get rollouts(): Rollouts {
    this._rollouts ??= new Rollouts(this.requestCtx);
    return this._rollouts;
  }

  /** The spend limits API. */
  public get spendLimits(): SpendLimits {
    this._spendLimits ??= new SpendLimits(this.requestCtx);
    return this._spendLimits;
  }

  /** The subscriptions API. */
  public get subscriptions(): Subscriptions {
    this._subscriptions ??= new Subscriptions(this.requestCtx);
    return this._subscriptions;
  }

  /** The tenant API. */
  public get tenantApi(): TenantApi {
    this._tenantApi ??= new TenantApi(this.requestCtx);
    return this._tenantApi;
  }

  /** The usage API. */
  public get usage(): Usage {
    this._usage ??= new Usage(this.requestCtx);
    return this._usage;
  }

  /** The webhooks API. */
  public get webhooks(): Webhooks {
    this._webhooks ??= new Webhooks(this.requestCtx);
    return this._webhooks;
  }
}

export default Meteroid;
