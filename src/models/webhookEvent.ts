// this file is @generated
import { decodeObject } from "../decode.js";
import {
  type AddonArchivedEvent,
  AddonArchivedEventSerializer,
} from "./addonArchivedEvent.js";
import {
  type AddonCreatedEvent,
  AddonCreatedEventSerializer,
} from "./addonCreatedEvent.js";
import {
  type AddonUpdatedEvent,
  AddonUpdatedEventSerializer,
} from "./addonUpdatedEvent.js";
import {
  type AlertTriggeredEvent,
  AlertTriggeredEventSerializer,
} from "./alertTriggeredEvent.js";
import {
  type CheckoutSessionPaymentKeptAsCreditEvent,
  CheckoutSessionPaymentKeptAsCreditEventSerializer,
} from "./checkoutSessionPaymentKeptAsCreditEvent.js";
import {
  type CouponArchivedEvent,
  CouponArchivedEventSerializer,
} from "./couponArchivedEvent.js";
import {
  type CouponCreatedEvent,
  CouponCreatedEventSerializer,
} from "./couponCreatedEvent.js";
import {
  type CouponUpdatedEvent,
  CouponUpdatedEventSerializer,
} from "./couponUpdatedEvent.js";
import {
  type CreditGrantExpiredEvent,
  CreditGrantExpiredEventSerializer,
} from "./creditGrantExpiredEvent.js";
import {
  type CreditGrantUpdatedEvent,
  CreditGrantUpdatedEventSerializer,
} from "./creditGrantUpdatedEvent.js";
import {
  type CreditNoteCreatedEvent,
  CreditNoteCreatedEventSerializer,
} from "./creditNoteCreatedEvent.js";
import {
  type CreditNoteFinalizedEvent,
  CreditNoteFinalizedEventSerializer,
} from "./creditNoteFinalizedEvent.js";
import {
  type CreditNoteVoidedEvent,
  CreditNoteVoidedEventSerializer,
} from "./creditNoteVoidedEvent.js";
import {
  type CustomerCreatedEvent,
  CustomerCreatedEventSerializer,
} from "./customerCreatedEvent.js";
import {
  type CustomerSignalEscalatedEvent,
  CustomerSignalEscalatedEventSerializer,
} from "./customerSignalEscalatedEvent.js";
import {
  type CustomerSignalRaisedEvent,
  CustomerSignalRaisedEventSerializer,
} from "./customerSignalRaisedEvent.js";
import {
  type CustomerSignalResolvedEvent,
  CustomerSignalResolvedEventSerializer,
} from "./customerSignalResolvedEvent.js";
import {
  type CustomerUpdatedEvent,
  CustomerUpdatedEventSerializer,
} from "./customerUpdatedEvent.js";
import {
  type EntitlementLimitReachedEvent,
  EntitlementLimitReachedEventSerializer,
} from "./entitlementLimitReachedEvent.js";
import {
  type EntitlementOverrideEndedEvent,
  EntitlementOverrideEndedEventSerializer,
} from "./entitlementOverrideEndedEvent.js";
import {
  type EntitlementOverrideEndingSoonEvent,
  EntitlementOverrideEndingSoonEventSerializer,
} from "./entitlementOverrideEndingSoonEvent.js";
import {
  type EntitlementUsageThresholdReachedEvent,
  EntitlementUsageThresholdReachedEventSerializer,
} from "./entitlementUsageThresholdReachedEvent.js";
import {
  type FeatureRequestCreatedEvent,
  FeatureRequestCreatedEventSerializer,
} from "./featureRequestCreatedEvent.js";
import {
  type FeatureRequestResolvedEvent,
  FeatureRequestResolvedEventSerializer,
} from "./featureRequestResolvedEvent.js";
import {
  type InvoiceAccountingPdfGeneratedEvent,
  InvoiceAccountingPdfGeneratedEventSerializer,
} from "./invoiceAccountingPdfGeneratedEvent.js";
import {
  type InvoiceClosedEvent,
  InvoiceClosedEventSerializer,
} from "./invoiceClosedEvent.js";
import {
  type InvoiceConsolidatedEvent,
  InvoiceConsolidatedEventSerializer,
} from "./invoiceConsolidatedEvent.js";
import {
  type InvoiceCreatedEvent,
  InvoiceCreatedEventSerializer,
} from "./invoiceCreatedEvent.js";
import {
  type InvoiceDeletedEvent,
  InvoiceDeletedEventSerializer,
} from "./invoiceDeletedEvent.js";
import {
  type InvoiceFinalizeFailedEvent,
  InvoiceFinalizeFailedEventSerializer,
} from "./invoiceFinalizeFailedEvent.js";
import {
  type InvoiceFinalizedEvent,
  InvoiceFinalizedEventSerializer,
} from "./invoiceFinalizedEvent.js";
import {
  type InvoiceMarkedUncollectibleEvent,
  InvoiceMarkedUncollectibleEventSerializer,
} from "./invoiceMarkedUncollectibleEvent.js";
import { type InvoicePaidEvent, InvoicePaidEventSerializer } from "./invoicePaidEvent.js";
import {
  type InvoiceVoidedEvent,
  InvoiceVoidedEventSerializer,
} from "./invoiceVoidedEvent.js";
import {
  type MetricArchivedEvent,
  MetricArchivedEventSerializer,
} from "./metricArchivedEvent.js";
import {
  type MetricCreatedEvent,
  MetricCreatedEventSerializer,
} from "./metricCreatedEvent.js";
import {
  type MetricUpdatedEvent,
  MetricUpdatedEventSerializer,
} from "./metricUpdatedEvent.js";
import {
  type OfferAppliedEvent,
  OfferAppliedEventSerializer,
} from "./offerAppliedEvent.js";
import {
  type OfferGrantEndedEvent,
  OfferGrantEndedEventSerializer,
} from "./offerGrantEndedEvent.js";
import {
  type PaymentFailedEvent,
  PaymentFailedEventSerializer,
} from "./paymentFailedEvent.js";
import {
  type PaymentReinstatedEvent,
  PaymentReinstatedEventSerializer,
} from "./paymentReinstatedEvent.js";
import {
  type PaymentReversedEvent,
  PaymentReversedEventSerializer,
} from "./paymentReversedEvent.js";
import {
  type PaymentSucceededEvent,
  PaymentSucceededEventSerializer,
} from "./paymentSucceededEvent.js";
import {
  type PlanArchivedEvent,
  PlanArchivedEventSerializer,
} from "./planArchivedEvent.js";
import { type PlanCreatedEvent, PlanCreatedEventSerializer } from "./planCreatedEvent.js";
import {
  type PlanPublishedEvent,
  PlanPublishedEventSerializer,
} from "./planPublishedEvent.js";
import {
  type ProductArchivedEvent,
  ProductArchivedEventSerializer,
} from "./productArchivedEvent.js";
import {
  type ProductCreatedEvent,
  ProductCreatedEventSerializer,
} from "./productCreatedEvent.js";
import {
  type ProductUpdatedEvent,
  ProductUpdatedEventSerializer,
} from "./productUpdatedEvent.js";
import {
  type QuoteAcceptedEvent,
  QuoteAcceptedEventSerializer,
} from "./quoteAcceptedEvent.js";
import {
  type QuoteCancelledEvent,
  QuoteCancelledEventSerializer,
} from "./quoteCancelledEvent.js";
import {
  type QuoteConversionFailedEvent,
  QuoteConversionFailedEventSerializer,
} from "./quoteConversionFailedEvent.js";
import {
  type QuoteConvertedEvent,
  QuoteConvertedEventSerializer,
} from "./quoteConvertedEvent.js";
import {
  type QuoteDeclinedEvent,
  QuoteDeclinedEventSerializer,
} from "./quoteDeclinedEvent.js";
import {
  type QuoteExpiredEvent,
  QuoteExpiredEventSerializer,
} from "./quoteExpiredEvent.js";
import { type QuoteSentEvent, QuoteSentEventSerializer } from "./quoteSentEvent.js";
import {
  type RefundFailedEvent,
  RefundFailedEventSerializer,
} from "./refundFailedEvent.js";
import {
  type RefundIssuedEvent,
  RefundIssuedEventSerializer,
} from "./refundIssuedEvent.js";
import {
  type RefundSettledEvent,
  RefundSettledEventSerializer,
} from "./refundSettledEvent.js";
import {
  type RetentionContactRequestedEvent,
  RetentionContactRequestedEventSerializer,
} from "./retentionContactRequestedEvent.js";
import {
  type RetentionSessionCompletedEvent,
  RetentionSessionCompletedEventSerializer,
} from "./retentionSessionCompletedEvent.js";
import {
  type SpendLimitClearedEvent,
  SpendLimitClearedEventSerializer,
} from "./spendLimitClearedEvent.js";
import {
  type SpendLimitReachedEvent,
  SpendLimitReachedEventSerializer,
} from "./spendLimitReachedEvent.js";
import {
  type SpendLimitThresholdReachedEvent,
  SpendLimitThresholdReachedEventSerializer,
} from "./spendLimitThresholdReachedEvent.js";
import {
  type SubscriptionCancelledEvent,
  SubscriptionCancelledEventSerializer,
} from "./subscriptionCancelledEvent.js";
import {
  type SubscriptionCreatedEvent,
  SubscriptionCreatedEventSerializer,
} from "./subscriptionCreatedEvent.js";
import {
  type SubscriptionEndedEvent,
  SubscriptionEndedEventSerializer,
} from "./subscriptionEndedEvent.js";
import {
  type SubscriptionPriceChangeAppliedEvent,
  SubscriptionPriceChangeAppliedEventSerializer,
} from "./subscriptionPriceChangeAppliedEvent.js";
import {
  type SubscriptionPriceChangeScheduledEvent,
  SubscriptionPriceChangeScheduledEventSerializer,
} from "./subscriptionPriceChangeScheduledEvent.js";
import {
  type SubscriptionPriceChangeWithdrawnEvent,
  SubscriptionPriceChangeWithdrawnEventSerializer,
} from "./subscriptionPriceChangeWithdrawnEvent.js";
import {
  type SubscriptionRenewalUpcomingEvent,
  SubscriptionRenewalUpcomingEventSerializer,
} from "./subscriptionRenewalUpcomingEvent.js";
import {
  type SubscriptionTrialEndedEvent,
  SubscriptionTrialEndedEventSerializer,
} from "./subscriptionTrialEndedEvent.js";
import {
  type SubscriptionTrialEndingSoonEvent,
  SubscriptionTrialEndingSoonEventSerializer,
} from "./subscriptionTrialEndingSoonEvent.js";
import {
  type SubscriptionUpdatedEvent,
  SubscriptionUpdatedEventSerializer,
} from "./subscriptionUpdatedEvent.js";
import {
  type WalletAutoTopUpCapReachedEvent,
  WalletAutoTopUpCapReachedEventSerializer,
} from "./walletAutoTopUpCapReachedEvent.js";
import {
  type WalletAutoTopUpConsentChangedEvent,
  WalletAutoTopUpConsentChangedEventSerializer,
} from "./walletAutoTopUpConsentChangedEvent.js";
import {
  type WalletAutoTopUpFailedEvent,
  WalletAutoTopUpFailedEventSerializer,
} from "./walletAutoTopUpFailedEvent.js";
import {
  type WalletAutoTopUpSuspendedEvent,
  WalletAutoTopUpSuspendedEventSerializer,
} from "./walletAutoTopUpSuspendedEvent.js";
import {
  type WalletBalanceLowEvent,
  WalletBalanceLowEventSerializer,
} from "./walletBalanceLowEvent.js";
import {
  type WalletCreditRecoveredEvent,
  WalletCreditRecoveredEventSerializer,
} from "./walletCreditRecoveredEvent.js";
import {
  type WalletCreditUnrecoveredEvent,
  WalletCreditUnrecoveredEventSerializer,
} from "./walletCreditUnrecoveredEvent.js";
import {
  type WalletDebitedEvent,
  WalletDebitedEventSerializer,
} from "./walletDebitedEvent.js";
import {
  type WalletDepletedEvent,
  WalletDepletedEventSerializer,
} from "./walletDepletedEvent.js";
import {
  type WalletFundedEvent,
  WalletFundedEventSerializer,
} from "./walletFundedEvent.js";
import {
  type WalletRecoveredEvent,
  WalletRecoveredEventSerializer,
} from "./walletRecoveredEvent.js";

export interface WebhookEventAddonArchived extends AddonArchivedEvent {
  type: "addon.archived";
}
export interface WebhookEventAddonCreated extends AddonCreatedEvent {
  type: "addon.created";
}
export interface WebhookEventAddonUpdated extends AddonUpdatedEvent {
  type: "addon.updated";
}
export interface WebhookEventAlertTriggered extends AlertTriggeredEvent {
  type: "alert.triggered";
}
export interface WebhookEventCheckoutSessionPaymentKeptAsCredit
  extends CheckoutSessionPaymentKeptAsCreditEvent {
  type: "checkout_session.payment_kept_as_credit";
}
export interface WebhookEventCouponArchived extends CouponArchivedEvent {
  type: "coupon.archived";
}
export interface WebhookEventCouponCreated extends CouponCreatedEvent {
  type: "coupon.created";
}
export interface WebhookEventCouponUpdated extends CouponUpdatedEvent {
  type: "coupon.updated";
}
export interface WebhookEventCreditGrantExpired extends CreditGrantExpiredEvent {
  type: "credit_grant.expired";
}
export interface WebhookEventCreditGrantUpdated extends CreditGrantUpdatedEvent {
  type: "credit_grant.updated";
}
export interface WebhookEventCreditNoteCreated extends CreditNoteCreatedEvent {
  type: "credit_note.created";
}
export interface WebhookEventCreditNoteFinalized extends CreditNoteFinalizedEvent {
  type: "credit_note.finalized";
}
export interface WebhookEventCreditNoteVoided extends CreditNoteVoidedEvent {
  type: "credit_note.voided";
}
export interface WebhookEventCustomerCreated extends CustomerCreatedEvent {
  type: "customer.created";
}
export interface WebhookEventCustomerUpdated extends CustomerUpdatedEvent {
  type: "customer.updated";
}
export interface WebhookEventCustomerSignalEscalated
  extends CustomerSignalEscalatedEvent {
  type: "customer_signal.escalated";
}
export interface WebhookEventCustomerSignalRaised extends CustomerSignalRaisedEvent {
  type: "customer_signal.raised";
}
export interface WebhookEventCustomerSignalResolved extends CustomerSignalResolvedEvent {
  type: "customer_signal.resolved";
}
export interface WebhookEventEntitlementLimitReached
  extends EntitlementLimitReachedEvent {
  type: "entitlement.limit_reached";
}
export interface WebhookEventEntitlementOverrideEnded
  extends EntitlementOverrideEndedEvent {
  type: "entitlement.override_ended";
}
export interface WebhookEventEntitlementOverrideEndingSoon
  extends EntitlementOverrideEndingSoonEvent {
  type: "entitlement.override_ending_soon";
}
export interface WebhookEventEntitlementUsageThresholdReached
  extends EntitlementUsageThresholdReachedEvent {
  type: "entitlement.usage_threshold_reached";
}
export interface WebhookEventFeatureRequestCreated extends FeatureRequestCreatedEvent {
  type: "feature_request.created";
}
export interface WebhookEventFeatureRequestResolved extends FeatureRequestResolvedEvent {
  type: "feature_request.resolved";
}
export interface WebhookEventInvoiceAccountingPdfGenerated
  extends InvoiceAccountingPdfGeneratedEvent {
  type: "invoice.accounting_pdf_generated";
}
export interface WebhookEventInvoiceClosed extends InvoiceClosedEvent {
  type: "invoice.closed";
}
export interface WebhookEventInvoiceConsolidated extends InvoiceConsolidatedEvent {
  type: "invoice.consolidated";
}
export interface WebhookEventInvoiceCreated extends InvoiceCreatedEvent {
  type: "invoice.created";
}
export interface WebhookEventInvoiceDeleted extends InvoiceDeletedEvent {
  type: "invoice.deleted";
}
export interface WebhookEventInvoiceFinalizeFailed extends InvoiceFinalizeFailedEvent {
  type: "invoice.finalize_failed";
}
export interface WebhookEventInvoiceFinalized extends InvoiceFinalizedEvent {
  type: "invoice.finalized";
}
export interface WebhookEventInvoiceMarkedUncollectible
  extends InvoiceMarkedUncollectibleEvent {
  type: "invoice.marked_uncollectible";
}
export interface WebhookEventInvoicePaid extends InvoicePaidEvent {
  type: "invoice.paid";
}
export interface WebhookEventInvoiceVoided extends InvoiceVoidedEvent {
  type: "invoice.voided";
}
export interface WebhookEventMetricArchived extends MetricArchivedEvent {
  type: "metric.archived";
}
export interface WebhookEventMetricCreated extends MetricCreatedEvent {
  type: "metric.created";
}
export interface WebhookEventMetricUpdated extends MetricUpdatedEvent {
  type: "metric.updated";
}
export interface WebhookEventOfferApplied extends OfferAppliedEvent {
  type: "offer.applied";
}
export interface WebhookEventOfferGrantEnded extends OfferGrantEndedEvent {
  type: "offer.grant_ended";
}
export interface WebhookEventPaymentFailed extends PaymentFailedEvent {
  type: "payment.failed";
}
export interface WebhookEventPaymentReinstated extends PaymentReinstatedEvent {
  type: "payment.reinstated";
}
export interface WebhookEventPaymentReversed extends PaymentReversedEvent {
  type: "payment.reversed";
}
export interface WebhookEventPaymentSucceeded extends PaymentSucceededEvent {
  type: "payment.succeeded";
}
export interface WebhookEventPlanArchived extends PlanArchivedEvent {
  type: "plan.archived";
}
export interface WebhookEventPlanCreated extends PlanCreatedEvent {
  type: "plan.created";
}
export interface WebhookEventPlanPublished extends PlanPublishedEvent {
  type: "plan.published";
}
export interface WebhookEventProductArchived extends ProductArchivedEvent {
  type: "product.archived";
}
export interface WebhookEventProductCreated extends ProductCreatedEvent {
  type: "product.created";
}
export interface WebhookEventProductUpdated extends ProductUpdatedEvent {
  type: "product.updated";
}
export interface WebhookEventQuoteAccepted extends QuoteAcceptedEvent {
  type: "quote.accepted";
}
export interface WebhookEventQuoteCancelled extends QuoteCancelledEvent {
  type: "quote.cancelled";
}
export interface WebhookEventQuoteConversionFailed extends QuoteConversionFailedEvent {
  type: "quote.conversion_failed";
}
export interface WebhookEventQuoteConverted extends QuoteConvertedEvent {
  type: "quote.converted";
}
export interface WebhookEventQuoteDeclined extends QuoteDeclinedEvent {
  type: "quote.declined";
}
export interface WebhookEventQuoteExpired extends QuoteExpiredEvent {
  type: "quote.expired";
}
export interface WebhookEventQuoteSent extends QuoteSentEvent {
  type: "quote.sent";
}
export interface WebhookEventRefundFailed extends RefundFailedEvent {
  type: "refund.failed";
}
export interface WebhookEventRefundIssued extends RefundIssuedEvent {
  type: "refund.issued";
}
export interface WebhookEventRefundSettled extends RefundSettledEvent {
  type: "refund.settled";
}
export interface WebhookEventRetentionContactRequested
  extends RetentionContactRequestedEvent {
  type: "retention.contact_requested";
}
export interface WebhookEventRetentionSessionCompleted
  extends RetentionSessionCompletedEvent {
  type: "retention.session_completed";
}
export interface WebhookEventSpendLimitCleared extends SpendLimitClearedEvent {
  type: "spend_limit.cleared";
}
export interface WebhookEventSpendLimitReached extends SpendLimitReachedEvent {
  type: "spend_limit.reached";
}
export interface WebhookEventSpendLimitThresholdReached
  extends SpendLimitThresholdReachedEvent {
  type: "spend_limit.threshold_reached";
}
export interface WebhookEventSubscriptionCancelled extends SubscriptionCancelledEvent {
  type: "subscription.cancelled";
}
export interface WebhookEventSubscriptionCreated extends SubscriptionCreatedEvent {
  type: "subscription.created";
}
export interface WebhookEventSubscriptionEnded extends SubscriptionEndedEvent {
  type: "subscription.ended";
}
export interface WebhookEventSubscriptionPriceChangeApplied
  extends SubscriptionPriceChangeAppliedEvent {
  type: "subscription.price_change.applied";
}
export interface WebhookEventSubscriptionPriceChangeScheduled
  extends SubscriptionPriceChangeScheduledEvent {
  type: "subscription.price_change.scheduled";
}
export interface WebhookEventSubscriptionPriceChangeWithdrawn
  extends SubscriptionPriceChangeWithdrawnEvent {
  type: "subscription.price_change.withdrawn";
}
export interface WebhookEventSubscriptionRenewalUpcoming
  extends SubscriptionRenewalUpcomingEvent {
  type: "subscription.renewal_upcoming";
}
export interface WebhookEventSubscriptionTrialEnded extends SubscriptionTrialEndedEvent {
  type: "subscription.trial_ended";
}
export interface WebhookEventSubscriptionTrialEndingSoon
  extends SubscriptionTrialEndingSoonEvent {
  type: "subscription.trial_ending_soon";
}
export interface WebhookEventSubscriptionUpdated extends SubscriptionUpdatedEvent {
  type: "subscription.updated";
}
export interface WebhookEventWalletAutoTopUpCapReached
  extends WalletAutoTopUpCapReachedEvent {
  type: "wallet.auto_top_up_cap_reached";
}
export interface WebhookEventWalletAutoTopUpConsentChanged
  extends WalletAutoTopUpConsentChangedEvent {
  type: "wallet.auto_top_up_consent_changed";
}
export interface WebhookEventWalletAutoTopUpFailed extends WalletAutoTopUpFailedEvent {
  type: "wallet.auto_top_up_failed";
}
export interface WebhookEventWalletAutoTopUpSuspended
  extends WalletAutoTopUpSuspendedEvent {
  type: "wallet.auto_top_up_suspended";
}
export interface WebhookEventWalletBalanceLow extends WalletBalanceLowEvent {
  type: "wallet.balance_low";
}
export interface WebhookEventWalletCreditRecovered extends WalletCreditRecoveredEvent {
  type: "wallet.credit_recovered";
}
export interface WebhookEventWalletCreditUnrecovered
  extends WalletCreditUnrecoveredEvent {
  type: "wallet.credit_unrecovered";
}
export interface WebhookEventWalletDebited extends WalletDebitedEvent {
  type: "wallet.debited";
}
export interface WebhookEventWalletDepleted extends WalletDepletedEvent {
  type: "wallet.depleted";
}
export interface WebhookEventWalletFunded extends WalletFundedEvent {
  type: "wallet.funded";
}
export interface WebhookEventWalletRecovered extends WalletRecoveredEvent {
  type: "wallet.recovered";
}

/** Any event's payload, told apart by its `type`: what an endpoint receives, whichever event types it subscribes to. */
export type WebhookEvent =
  | WebhookEventAddonArchived
  | WebhookEventAddonCreated
  | WebhookEventAddonUpdated
  | WebhookEventAlertTriggered
  | WebhookEventCheckoutSessionPaymentKeptAsCredit
  | WebhookEventCouponArchived
  | WebhookEventCouponCreated
  | WebhookEventCouponUpdated
  | WebhookEventCreditGrantExpired
  | WebhookEventCreditGrantUpdated
  | WebhookEventCreditNoteCreated
  | WebhookEventCreditNoteFinalized
  | WebhookEventCreditNoteVoided
  | WebhookEventCustomerCreated
  | WebhookEventCustomerUpdated
  | WebhookEventCustomerSignalEscalated
  | WebhookEventCustomerSignalRaised
  | WebhookEventCustomerSignalResolved
  | WebhookEventEntitlementLimitReached
  | WebhookEventEntitlementOverrideEnded
  | WebhookEventEntitlementOverrideEndingSoon
  | WebhookEventEntitlementUsageThresholdReached
  | WebhookEventFeatureRequestCreated
  | WebhookEventFeatureRequestResolved
  | WebhookEventInvoiceAccountingPdfGenerated
  | WebhookEventInvoiceClosed
  | WebhookEventInvoiceConsolidated
  | WebhookEventInvoiceCreated
  | WebhookEventInvoiceDeleted
  | WebhookEventInvoiceFinalizeFailed
  | WebhookEventInvoiceFinalized
  | WebhookEventInvoiceMarkedUncollectible
  | WebhookEventInvoicePaid
  | WebhookEventInvoiceVoided
  | WebhookEventMetricArchived
  | WebhookEventMetricCreated
  | WebhookEventMetricUpdated
  | WebhookEventOfferApplied
  | WebhookEventOfferGrantEnded
  | WebhookEventPaymentFailed
  | WebhookEventPaymentReinstated
  | WebhookEventPaymentReversed
  | WebhookEventPaymentSucceeded
  | WebhookEventPlanArchived
  | WebhookEventPlanCreated
  | WebhookEventPlanPublished
  | WebhookEventProductArchived
  | WebhookEventProductCreated
  | WebhookEventProductUpdated
  | WebhookEventQuoteAccepted
  | WebhookEventQuoteCancelled
  | WebhookEventQuoteConversionFailed
  | WebhookEventQuoteConverted
  | WebhookEventQuoteDeclined
  | WebhookEventQuoteExpired
  | WebhookEventQuoteSent
  | WebhookEventRefundFailed
  | WebhookEventRefundIssued
  | WebhookEventRefundSettled
  | WebhookEventRetentionContactRequested
  | WebhookEventRetentionSessionCompleted
  | WebhookEventSpendLimitCleared
  | WebhookEventSpendLimitReached
  | WebhookEventSpendLimitThresholdReached
  | WebhookEventSubscriptionCancelled
  | WebhookEventSubscriptionCreated
  | WebhookEventSubscriptionEnded
  | WebhookEventSubscriptionPriceChangeApplied
  | WebhookEventSubscriptionPriceChangeScheduled
  | WebhookEventSubscriptionPriceChangeWithdrawn
  | WebhookEventSubscriptionRenewalUpcoming
  | WebhookEventSubscriptionTrialEnded
  | WebhookEventSubscriptionTrialEndingSoon
  | WebhookEventSubscriptionUpdated
  | WebhookEventWalletAutoTopUpCapReached
  | WebhookEventWalletAutoTopUpConsentChanged
  | WebhookEventWalletAutoTopUpFailed
  | WebhookEventWalletAutoTopUpSuspended
  | WebhookEventWalletBalanceLow
  | WebhookEventWalletCreditRecovered
  | WebhookEventWalletCreditUnrecovered
  | WebhookEventWalletDebited
  | WebhookEventWalletDepleted
  | WebhookEventWalletFunded
  | WebhookEventWalletRecovered;

/** Converts `WebhookEvent` values from (`parse`) and to (`serialize`) their JSON form. */
export const WebhookEventSerializer = {
  parse(json: any, path = "$"): WebhookEvent {
    decodeObject(json, path);
    switch (json["type"]) {
      case "addon.archived":
        return {
          ...AddonArchivedEventSerializer.parse(json, path),
          type: "addon.archived",
        };
      case "addon.created":
        return {
          ...AddonCreatedEventSerializer.parse(json, path),
          type: "addon.created",
        };
      case "addon.updated":
        return {
          ...AddonUpdatedEventSerializer.parse(json, path),
          type: "addon.updated",
        };
      case "alert.triggered":
        return {
          ...AlertTriggeredEventSerializer.parse(json, path),
          type: "alert.triggered",
        };
      case "checkout_session.payment_kept_as_credit":
        return {
          ...CheckoutSessionPaymentKeptAsCreditEventSerializer.parse(json, path),
          type: "checkout_session.payment_kept_as_credit",
        };
      case "coupon.archived":
        return {
          ...CouponArchivedEventSerializer.parse(json, path),
          type: "coupon.archived",
        };
      case "coupon.created":
        return {
          ...CouponCreatedEventSerializer.parse(json, path),
          type: "coupon.created",
        };
      case "coupon.updated":
        return {
          ...CouponUpdatedEventSerializer.parse(json, path),
          type: "coupon.updated",
        };
      case "credit_grant.expired":
        return {
          ...CreditGrantExpiredEventSerializer.parse(json, path),
          type: "credit_grant.expired",
        };
      case "credit_grant.updated":
        return {
          ...CreditGrantUpdatedEventSerializer.parse(json, path),
          type: "credit_grant.updated",
        };
      case "credit_note.created":
        return {
          ...CreditNoteCreatedEventSerializer.parse(json, path),
          type: "credit_note.created",
        };
      case "credit_note.finalized":
        return {
          ...CreditNoteFinalizedEventSerializer.parse(json, path),
          type: "credit_note.finalized",
        };
      case "credit_note.voided":
        return {
          ...CreditNoteVoidedEventSerializer.parse(json, path),
          type: "credit_note.voided",
        };
      case "customer.created":
        return {
          ...CustomerCreatedEventSerializer.parse(json, path),
          type: "customer.created",
        };
      case "customer.updated":
        return {
          ...CustomerUpdatedEventSerializer.parse(json, path),
          type: "customer.updated",
        };
      case "customer_signal.escalated":
        return {
          ...CustomerSignalEscalatedEventSerializer.parse(json, path),
          type: "customer_signal.escalated",
        };
      case "customer_signal.raised":
        return {
          ...CustomerSignalRaisedEventSerializer.parse(json, path),
          type: "customer_signal.raised",
        };
      case "customer_signal.resolved":
        return {
          ...CustomerSignalResolvedEventSerializer.parse(json, path),
          type: "customer_signal.resolved",
        };
      case "entitlement.limit_reached":
        return {
          ...EntitlementLimitReachedEventSerializer.parse(json, path),
          type: "entitlement.limit_reached",
        };
      case "entitlement.override_ended":
        return {
          ...EntitlementOverrideEndedEventSerializer.parse(json, path),
          type: "entitlement.override_ended",
        };
      case "entitlement.override_ending_soon":
        return {
          ...EntitlementOverrideEndingSoonEventSerializer.parse(json, path),
          type: "entitlement.override_ending_soon",
        };
      case "entitlement.usage_threshold_reached":
        return {
          ...EntitlementUsageThresholdReachedEventSerializer.parse(json, path),
          type: "entitlement.usage_threshold_reached",
        };
      case "feature_request.created":
        return {
          ...FeatureRequestCreatedEventSerializer.parse(json, path),
          type: "feature_request.created",
        };
      case "feature_request.resolved":
        return {
          ...FeatureRequestResolvedEventSerializer.parse(json, path),
          type: "feature_request.resolved",
        };
      case "invoice.accounting_pdf_generated":
        return {
          ...InvoiceAccountingPdfGeneratedEventSerializer.parse(json, path),
          type: "invoice.accounting_pdf_generated",
        };
      case "invoice.closed":
        return {
          ...InvoiceClosedEventSerializer.parse(json, path),
          type: "invoice.closed",
        };
      case "invoice.consolidated":
        return {
          ...InvoiceConsolidatedEventSerializer.parse(json, path),
          type: "invoice.consolidated",
        };
      case "invoice.created":
        return {
          ...InvoiceCreatedEventSerializer.parse(json, path),
          type: "invoice.created",
        };
      case "invoice.deleted":
        return {
          ...InvoiceDeletedEventSerializer.parse(json, path),
          type: "invoice.deleted",
        };
      case "invoice.finalize_failed":
        return {
          ...InvoiceFinalizeFailedEventSerializer.parse(json, path),
          type: "invoice.finalize_failed",
        };
      case "invoice.finalized":
        return {
          ...InvoiceFinalizedEventSerializer.parse(json, path),
          type: "invoice.finalized",
        };
      case "invoice.marked_uncollectible":
        return {
          ...InvoiceMarkedUncollectibleEventSerializer.parse(json, path),
          type: "invoice.marked_uncollectible",
        };
      case "invoice.paid":
        return {
          ...InvoicePaidEventSerializer.parse(json, path),
          type: "invoice.paid",
        };
      case "invoice.voided":
        return {
          ...InvoiceVoidedEventSerializer.parse(json, path),
          type: "invoice.voided",
        };
      case "metric.archived":
        return {
          ...MetricArchivedEventSerializer.parse(json, path),
          type: "metric.archived",
        };
      case "metric.created":
        return {
          ...MetricCreatedEventSerializer.parse(json, path),
          type: "metric.created",
        };
      case "metric.updated":
        return {
          ...MetricUpdatedEventSerializer.parse(json, path),
          type: "metric.updated",
        };
      case "offer.applied":
        return {
          ...OfferAppliedEventSerializer.parse(json, path),
          type: "offer.applied",
        };
      case "offer.grant_ended":
        return {
          ...OfferGrantEndedEventSerializer.parse(json, path),
          type: "offer.grant_ended",
        };
      case "payment.failed":
        return {
          ...PaymentFailedEventSerializer.parse(json, path),
          type: "payment.failed",
        };
      case "payment.reinstated":
        return {
          ...PaymentReinstatedEventSerializer.parse(json, path),
          type: "payment.reinstated",
        };
      case "payment.reversed":
        return {
          ...PaymentReversedEventSerializer.parse(json, path),
          type: "payment.reversed",
        };
      case "payment.succeeded":
        return {
          ...PaymentSucceededEventSerializer.parse(json, path),
          type: "payment.succeeded",
        };
      case "plan.archived":
        return {
          ...PlanArchivedEventSerializer.parse(json, path),
          type: "plan.archived",
        };
      case "plan.created":
        return {
          ...PlanCreatedEventSerializer.parse(json, path),
          type: "plan.created",
        };
      case "plan.published":
        return {
          ...PlanPublishedEventSerializer.parse(json, path),
          type: "plan.published",
        };
      case "product.archived":
        return {
          ...ProductArchivedEventSerializer.parse(json, path),
          type: "product.archived",
        };
      case "product.created":
        return {
          ...ProductCreatedEventSerializer.parse(json, path),
          type: "product.created",
        };
      case "product.updated":
        return {
          ...ProductUpdatedEventSerializer.parse(json, path),
          type: "product.updated",
        };
      case "quote.accepted":
        return {
          ...QuoteAcceptedEventSerializer.parse(json, path),
          type: "quote.accepted",
        };
      case "quote.cancelled":
        return {
          ...QuoteCancelledEventSerializer.parse(json, path),
          type: "quote.cancelled",
        };
      case "quote.conversion_failed":
        return {
          ...QuoteConversionFailedEventSerializer.parse(json, path),
          type: "quote.conversion_failed",
        };
      case "quote.converted":
        return {
          ...QuoteConvertedEventSerializer.parse(json, path),
          type: "quote.converted",
        };
      case "quote.declined":
        return {
          ...QuoteDeclinedEventSerializer.parse(json, path),
          type: "quote.declined",
        };
      case "quote.expired":
        return {
          ...QuoteExpiredEventSerializer.parse(json, path),
          type: "quote.expired",
        };
      case "quote.sent":
        return {
          ...QuoteSentEventSerializer.parse(json, path),
          type: "quote.sent",
        };
      case "refund.failed":
        return {
          ...RefundFailedEventSerializer.parse(json, path),
          type: "refund.failed",
        };
      case "refund.issued":
        return {
          ...RefundIssuedEventSerializer.parse(json, path),
          type: "refund.issued",
        };
      case "refund.settled":
        return {
          ...RefundSettledEventSerializer.parse(json, path),
          type: "refund.settled",
        };
      case "retention.contact_requested":
        return {
          ...RetentionContactRequestedEventSerializer.parse(json, path),
          type: "retention.contact_requested",
        };
      case "retention.session_completed":
        return {
          ...RetentionSessionCompletedEventSerializer.parse(json, path),
          type: "retention.session_completed",
        };
      case "spend_limit.cleared":
        return {
          ...SpendLimitClearedEventSerializer.parse(json, path),
          type: "spend_limit.cleared",
        };
      case "spend_limit.reached":
        return {
          ...SpendLimitReachedEventSerializer.parse(json, path),
          type: "spend_limit.reached",
        };
      case "spend_limit.threshold_reached":
        return {
          ...SpendLimitThresholdReachedEventSerializer.parse(json, path),
          type: "spend_limit.threshold_reached",
        };
      case "subscription.cancelled":
        return {
          ...SubscriptionCancelledEventSerializer.parse(json, path),
          type: "subscription.cancelled",
        };
      case "subscription.created":
        return {
          ...SubscriptionCreatedEventSerializer.parse(json, path),
          type: "subscription.created",
        };
      case "subscription.ended":
        return {
          ...SubscriptionEndedEventSerializer.parse(json, path),
          type: "subscription.ended",
        };
      case "subscription.price_change.applied":
        return {
          ...SubscriptionPriceChangeAppliedEventSerializer.parse(json, path),
          type: "subscription.price_change.applied",
        };
      case "subscription.price_change.scheduled":
        return {
          ...SubscriptionPriceChangeScheduledEventSerializer.parse(json, path),
          type: "subscription.price_change.scheduled",
        };
      case "subscription.price_change.withdrawn":
        return {
          ...SubscriptionPriceChangeWithdrawnEventSerializer.parse(json, path),
          type: "subscription.price_change.withdrawn",
        };
      case "subscription.renewal_upcoming":
        return {
          ...SubscriptionRenewalUpcomingEventSerializer.parse(json, path),
          type: "subscription.renewal_upcoming",
        };
      case "subscription.trial_ended":
        return {
          ...SubscriptionTrialEndedEventSerializer.parse(json, path),
          type: "subscription.trial_ended",
        };
      case "subscription.trial_ending_soon":
        return {
          ...SubscriptionTrialEndingSoonEventSerializer.parse(json, path),
          type: "subscription.trial_ending_soon",
        };
      case "subscription.updated":
        return {
          ...SubscriptionUpdatedEventSerializer.parse(json, path),
          type: "subscription.updated",
        };
      case "wallet.auto_top_up_cap_reached":
        return {
          ...WalletAutoTopUpCapReachedEventSerializer.parse(json, path),
          type: "wallet.auto_top_up_cap_reached",
        };
      case "wallet.auto_top_up_consent_changed":
        return {
          ...WalletAutoTopUpConsentChangedEventSerializer.parse(json, path),
          type: "wallet.auto_top_up_consent_changed",
        };
      case "wallet.auto_top_up_failed":
        return {
          ...WalletAutoTopUpFailedEventSerializer.parse(json, path),
          type: "wallet.auto_top_up_failed",
        };
      case "wallet.auto_top_up_suspended":
        return {
          ...WalletAutoTopUpSuspendedEventSerializer.parse(json, path),
          type: "wallet.auto_top_up_suspended",
        };
      case "wallet.balance_low":
        return {
          ...WalletBalanceLowEventSerializer.parse(json, path),
          type: "wallet.balance_low",
        };
      case "wallet.credit_recovered":
        return {
          ...WalletCreditRecoveredEventSerializer.parse(json, path),
          type: "wallet.credit_recovered",
        };
      case "wallet.credit_unrecovered":
        return {
          ...WalletCreditUnrecoveredEventSerializer.parse(json, path),
          type: "wallet.credit_unrecovered",
        };
      case "wallet.debited":
        return {
          ...WalletDebitedEventSerializer.parse(json, path),
          type: "wallet.debited",
        };
      case "wallet.depleted":
        return {
          ...WalletDepletedEventSerializer.parse(json, path),
          type: "wallet.depleted",
        };
      case "wallet.funded":
        return {
          ...WalletFundedEventSerializer.parse(json, path),
          type: "wallet.funded",
        };
      case "wallet.recovered":
        return {
          ...WalletRecoveredEventSerializer.parse(json, path),
          type: "wallet.recovered",
        };
      default:
        // A variant added to the API after this SDK was generated, kept as received.
        return json;
    }
  },

  serialize(value: WebhookEvent): any {
    switch (value.type) {
      case "addon.archived":
        return {
          ...AddonArchivedEventSerializer.serialize(value),
          type: "addon.archived",
        };
      case "addon.created":
        return {
          ...AddonCreatedEventSerializer.serialize(value),
          type: "addon.created",
        };
      case "addon.updated":
        return {
          ...AddonUpdatedEventSerializer.serialize(value),
          type: "addon.updated",
        };
      case "alert.triggered":
        return {
          ...AlertTriggeredEventSerializer.serialize(value),
          type: "alert.triggered",
        };
      case "checkout_session.payment_kept_as_credit":
        return {
          ...CheckoutSessionPaymentKeptAsCreditEventSerializer.serialize(value),
          type: "checkout_session.payment_kept_as_credit",
        };
      case "coupon.archived":
        return {
          ...CouponArchivedEventSerializer.serialize(value),
          type: "coupon.archived",
        };
      case "coupon.created":
        return {
          ...CouponCreatedEventSerializer.serialize(value),
          type: "coupon.created",
        };
      case "coupon.updated":
        return {
          ...CouponUpdatedEventSerializer.serialize(value),
          type: "coupon.updated",
        };
      case "credit_grant.expired":
        return {
          ...CreditGrantExpiredEventSerializer.serialize(value),
          type: "credit_grant.expired",
        };
      case "credit_grant.updated":
        return {
          ...CreditGrantUpdatedEventSerializer.serialize(value),
          type: "credit_grant.updated",
        };
      case "credit_note.created":
        return {
          ...CreditNoteCreatedEventSerializer.serialize(value),
          type: "credit_note.created",
        };
      case "credit_note.finalized":
        return {
          ...CreditNoteFinalizedEventSerializer.serialize(value),
          type: "credit_note.finalized",
        };
      case "credit_note.voided":
        return {
          ...CreditNoteVoidedEventSerializer.serialize(value),
          type: "credit_note.voided",
        };
      case "customer.created":
        return {
          ...CustomerCreatedEventSerializer.serialize(value),
          type: "customer.created",
        };
      case "customer.updated":
        return {
          ...CustomerUpdatedEventSerializer.serialize(value),
          type: "customer.updated",
        };
      case "customer_signal.escalated":
        return {
          ...CustomerSignalEscalatedEventSerializer.serialize(value),
          type: "customer_signal.escalated",
        };
      case "customer_signal.raised":
        return {
          ...CustomerSignalRaisedEventSerializer.serialize(value),
          type: "customer_signal.raised",
        };
      case "customer_signal.resolved":
        return {
          ...CustomerSignalResolvedEventSerializer.serialize(value),
          type: "customer_signal.resolved",
        };
      case "entitlement.limit_reached":
        return {
          ...EntitlementLimitReachedEventSerializer.serialize(value),
          type: "entitlement.limit_reached",
        };
      case "entitlement.override_ended":
        return {
          ...EntitlementOverrideEndedEventSerializer.serialize(value),
          type: "entitlement.override_ended",
        };
      case "entitlement.override_ending_soon":
        return {
          ...EntitlementOverrideEndingSoonEventSerializer.serialize(value),
          type: "entitlement.override_ending_soon",
        };
      case "entitlement.usage_threshold_reached":
        return {
          ...EntitlementUsageThresholdReachedEventSerializer.serialize(value),
          type: "entitlement.usage_threshold_reached",
        };
      case "feature_request.created":
        return {
          ...FeatureRequestCreatedEventSerializer.serialize(value),
          type: "feature_request.created",
        };
      case "feature_request.resolved":
        return {
          ...FeatureRequestResolvedEventSerializer.serialize(value),
          type: "feature_request.resolved",
        };
      case "invoice.accounting_pdf_generated":
        return {
          ...InvoiceAccountingPdfGeneratedEventSerializer.serialize(value),
          type: "invoice.accounting_pdf_generated",
        };
      case "invoice.closed":
        return {
          ...InvoiceClosedEventSerializer.serialize(value),
          type: "invoice.closed",
        };
      case "invoice.consolidated":
        return {
          ...InvoiceConsolidatedEventSerializer.serialize(value),
          type: "invoice.consolidated",
        };
      case "invoice.created":
        return {
          ...InvoiceCreatedEventSerializer.serialize(value),
          type: "invoice.created",
        };
      case "invoice.deleted":
        return {
          ...InvoiceDeletedEventSerializer.serialize(value),
          type: "invoice.deleted",
        };
      case "invoice.finalize_failed":
        return {
          ...InvoiceFinalizeFailedEventSerializer.serialize(value),
          type: "invoice.finalize_failed",
        };
      case "invoice.finalized":
        return {
          ...InvoiceFinalizedEventSerializer.serialize(value),
          type: "invoice.finalized",
        };
      case "invoice.marked_uncollectible":
        return {
          ...InvoiceMarkedUncollectibleEventSerializer.serialize(value),
          type: "invoice.marked_uncollectible",
        };
      case "invoice.paid":
        return {
          ...InvoicePaidEventSerializer.serialize(value),
          type: "invoice.paid",
        };
      case "invoice.voided":
        return {
          ...InvoiceVoidedEventSerializer.serialize(value),
          type: "invoice.voided",
        };
      case "metric.archived":
        return {
          ...MetricArchivedEventSerializer.serialize(value),
          type: "metric.archived",
        };
      case "metric.created":
        return {
          ...MetricCreatedEventSerializer.serialize(value),
          type: "metric.created",
        };
      case "metric.updated":
        return {
          ...MetricUpdatedEventSerializer.serialize(value),
          type: "metric.updated",
        };
      case "offer.applied":
        return {
          ...OfferAppliedEventSerializer.serialize(value),
          type: "offer.applied",
        };
      case "offer.grant_ended":
        return {
          ...OfferGrantEndedEventSerializer.serialize(value),
          type: "offer.grant_ended",
        };
      case "payment.failed":
        return {
          ...PaymentFailedEventSerializer.serialize(value),
          type: "payment.failed",
        };
      case "payment.reinstated":
        return {
          ...PaymentReinstatedEventSerializer.serialize(value),
          type: "payment.reinstated",
        };
      case "payment.reversed":
        return {
          ...PaymentReversedEventSerializer.serialize(value),
          type: "payment.reversed",
        };
      case "payment.succeeded":
        return {
          ...PaymentSucceededEventSerializer.serialize(value),
          type: "payment.succeeded",
        };
      case "plan.archived":
        return {
          ...PlanArchivedEventSerializer.serialize(value),
          type: "plan.archived",
        };
      case "plan.created":
        return {
          ...PlanCreatedEventSerializer.serialize(value),
          type: "plan.created",
        };
      case "plan.published":
        return {
          ...PlanPublishedEventSerializer.serialize(value),
          type: "plan.published",
        };
      case "product.archived":
        return {
          ...ProductArchivedEventSerializer.serialize(value),
          type: "product.archived",
        };
      case "product.created":
        return {
          ...ProductCreatedEventSerializer.serialize(value),
          type: "product.created",
        };
      case "product.updated":
        return {
          ...ProductUpdatedEventSerializer.serialize(value),
          type: "product.updated",
        };
      case "quote.accepted":
        return {
          ...QuoteAcceptedEventSerializer.serialize(value),
          type: "quote.accepted",
        };
      case "quote.cancelled":
        return {
          ...QuoteCancelledEventSerializer.serialize(value),
          type: "quote.cancelled",
        };
      case "quote.conversion_failed":
        return {
          ...QuoteConversionFailedEventSerializer.serialize(value),
          type: "quote.conversion_failed",
        };
      case "quote.converted":
        return {
          ...QuoteConvertedEventSerializer.serialize(value),
          type: "quote.converted",
        };
      case "quote.declined":
        return {
          ...QuoteDeclinedEventSerializer.serialize(value),
          type: "quote.declined",
        };
      case "quote.expired":
        return {
          ...QuoteExpiredEventSerializer.serialize(value),
          type: "quote.expired",
        };
      case "quote.sent":
        return {
          ...QuoteSentEventSerializer.serialize(value),
          type: "quote.sent",
        };
      case "refund.failed":
        return {
          ...RefundFailedEventSerializer.serialize(value),
          type: "refund.failed",
        };
      case "refund.issued":
        return {
          ...RefundIssuedEventSerializer.serialize(value),
          type: "refund.issued",
        };
      case "refund.settled":
        return {
          ...RefundSettledEventSerializer.serialize(value),
          type: "refund.settled",
        };
      case "retention.contact_requested":
        return {
          ...RetentionContactRequestedEventSerializer.serialize(value),
          type: "retention.contact_requested",
        };
      case "retention.session_completed":
        return {
          ...RetentionSessionCompletedEventSerializer.serialize(value),
          type: "retention.session_completed",
        };
      case "spend_limit.cleared":
        return {
          ...SpendLimitClearedEventSerializer.serialize(value),
          type: "spend_limit.cleared",
        };
      case "spend_limit.reached":
        return {
          ...SpendLimitReachedEventSerializer.serialize(value),
          type: "spend_limit.reached",
        };
      case "spend_limit.threshold_reached":
        return {
          ...SpendLimitThresholdReachedEventSerializer.serialize(value),
          type: "spend_limit.threshold_reached",
        };
      case "subscription.cancelled":
        return {
          ...SubscriptionCancelledEventSerializer.serialize(value),
          type: "subscription.cancelled",
        };
      case "subscription.created":
        return {
          ...SubscriptionCreatedEventSerializer.serialize(value),
          type: "subscription.created",
        };
      case "subscription.ended":
        return {
          ...SubscriptionEndedEventSerializer.serialize(value),
          type: "subscription.ended",
        };
      case "subscription.price_change.applied":
        return {
          ...SubscriptionPriceChangeAppliedEventSerializer.serialize(value),
          type: "subscription.price_change.applied",
        };
      case "subscription.price_change.scheduled":
        return {
          ...SubscriptionPriceChangeScheduledEventSerializer.serialize(value),
          type: "subscription.price_change.scheduled",
        };
      case "subscription.price_change.withdrawn":
        return {
          ...SubscriptionPriceChangeWithdrawnEventSerializer.serialize(value),
          type: "subscription.price_change.withdrawn",
        };
      case "subscription.renewal_upcoming":
        return {
          ...SubscriptionRenewalUpcomingEventSerializer.serialize(value),
          type: "subscription.renewal_upcoming",
        };
      case "subscription.trial_ended":
        return {
          ...SubscriptionTrialEndedEventSerializer.serialize(value),
          type: "subscription.trial_ended",
        };
      case "subscription.trial_ending_soon":
        return {
          ...SubscriptionTrialEndingSoonEventSerializer.serialize(value),
          type: "subscription.trial_ending_soon",
        };
      case "subscription.updated":
        return {
          ...SubscriptionUpdatedEventSerializer.serialize(value),
          type: "subscription.updated",
        };
      case "wallet.auto_top_up_cap_reached":
        return {
          ...WalletAutoTopUpCapReachedEventSerializer.serialize(value),
          type: "wallet.auto_top_up_cap_reached",
        };
      case "wallet.auto_top_up_consent_changed":
        return {
          ...WalletAutoTopUpConsentChangedEventSerializer.serialize(value),
          type: "wallet.auto_top_up_consent_changed",
        };
      case "wallet.auto_top_up_failed":
        return {
          ...WalletAutoTopUpFailedEventSerializer.serialize(value),
          type: "wallet.auto_top_up_failed",
        };
      case "wallet.auto_top_up_suspended":
        return {
          ...WalletAutoTopUpSuspendedEventSerializer.serialize(value),
          type: "wallet.auto_top_up_suspended",
        };
      case "wallet.balance_low":
        return {
          ...WalletBalanceLowEventSerializer.serialize(value),
          type: "wallet.balance_low",
        };
      case "wallet.credit_recovered":
        return {
          ...WalletCreditRecoveredEventSerializer.serialize(value),
          type: "wallet.credit_recovered",
        };
      case "wallet.credit_unrecovered":
        return {
          ...WalletCreditUnrecoveredEventSerializer.serialize(value),
          type: "wallet.credit_unrecovered",
        };
      case "wallet.debited":
        return {
          ...WalletDebitedEventSerializer.serialize(value),
          type: "wallet.debited",
        };
      case "wallet.depleted":
        return {
          ...WalletDepletedEventSerializer.serialize(value),
          type: "wallet.depleted",
        };
      case "wallet.funded":
        return {
          ...WalletFundedEventSerializer.serialize(value),
          type: "wallet.funded",
        };
      case "wallet.recovered":
        return {
          ...WalletRecoveredEventSerializer.serialize(value),
          type: "wallet.recovered",
        };
      default:
        return value;
    }
  },
};
