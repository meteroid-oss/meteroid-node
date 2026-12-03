// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type Address, AddressSerializer } from "./address.js";
import { type Currency, CurrencySerializer } from "./currency.js";
import { type CustomTaxRate, CustomTaxRateSerializer } from "./customTaxRate.js";
import { type CustomerType, CustomerTypeSerializer } from "./customerType.js";
import {
  type ElectronicAddress,
  ElectronicAddressSerializer,
} from "./electronicAddress.js";
import {
  type InvoicingEntityId,
  InvoicingEntityIdSerializer,
} from "./invoicingEntityId.js";
import { type ShippingAddress, ShippingAddressSerializer } from "./shippingAddress.js";

export interface CustomerCreateRequest {
  alias?: string | null | undefined;
  billingAddress?: Address | null | undefined;
  billingEmail?: string | null | undefined;
  /**
   * BT-10 — the reference the buyer routes invoices by (a Leitweg-ID for German
   * public bodies). Required by XRechnung.
   */
  buyerReference?: string | null | undefined;
  connectedAccountId?: string | null | undefined;
  /**
   * One of the tenant's currencies. Omitted: the first subscription, invoice or wallet
   * credit sets it.
   */
  currency?: Currency | null | undefined;
  /**
   * User-defined custom property values, keyed by definition `key`. Validated against the
   * tenant's `CUSTOMER` property definitions. Omit to leave unset.
   */
  customProperties?: unknown | undefined;
  customTaxes?: CustomTaxRate[] | undefined;
  /** `INDIVIDUAL` requires `first_name`, `last_name`, and a billing-address country. */
  customerType?: CustomerType | undefined;
  /** BT-49 — where the buyer receives e-invoices. */
  electronicAddress?: ElectronicAddress | null | undefined;
  /** Free-text legal exemption mention surfaced on exempt invoices. */
  exemptionReason?: string | null | undefined;
  firstName?: string | null | undefined;
  invoicingEmails?: string[] | undefined;
  invoicingEntityId?: InvoicingEntityId | null | undefined;
  /**
   * Deprecated: use `preferred_locales`. Applied only when `preferred_locales` is absent.
   *
   * @deprecated
   */
  invoicingLanguage?: string | null | undefined;
  isTaxExempt?: boolean | null | undefined;
  lastName?: string | null | undefined;
  /** BT-47 — the buyer's national register identifier (SIREN/SIRET, HRB). */
  legalNumber?: string | null | undefined;
  /** Required for `COMPANY`. Ignored for `INDIVIDUAL`: derived from `first_name` + `last_name`. */
  name?: string | undefined;
  phone?: string | null | undefined;
  /**
   * Preferred document languages, most-preferred first (BCP-47 tags, e.g.
   * `["fr-FR", "en"]`); overrides the invoicing entity default. The first one the
   * renderer has a template for wins, so an unsupported entry alongside a supported
   * one just falls through; a list of only unsupported ones is rejected.
   */
  preferredLocales?: string[] | null | undefined;
  shippingAddress?: ShippingAddress | null | undefined;
  signupProductFamilyId?: string | null | undefined;
  /**
   * Subscribes the customer to the sign-up plan of `signup_product_family_id`, or of the only
   * product line that has one. Needs the customer portal's self-service.
   */
  subscribeToSignupPlan?: boolean | undefined;
  vatNumber?: string | null | undefined;
}

/** Converts `CustomerCreateRequest` values from (`parse`) and to (`serialize`) their JSON form. */
export const CustomerCreateRequestSerializer = {
  parse(json: any, path = "$"): CustomerCreateRequest {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "alias",
        "billing_address",
        "billing_email",
        "buyer_reference",
        "connected_account_id",
        "currency",
        "custom_properties",
        "custom_taxes",
        "customer_type",
        "electronic_address",
        "exemption_reason",
        "first_name",
        "invoicing_emails",
        "invoicing_entity_id",
        "invoicing_language",
        "is_tax_exempt",
        "last_name",
        "legal_number",
        "name",
        "phone",
        "preferred_locales",
        "shipping_address",
        "signup_product_family_id",
        "subscribe_to_signup_plan",
        "vat_number",
      ]),
      alias:
        json["alias"] != null
          ? decodeString(json["alias"], path, "alias")
          : json["alias"],
      billingAddress:
        json["billing_address"] != null
          ? AddressSerializer.parse(
              json["billing_address"],
              decodePath(path, "billing_address")
            )
          : json["billing_address"],
      billingEmail:
        json["billing_email"] != null
          ? decodeString(json["billing_email"], path, "billing_email")
          : json["billing_email"],
      buyerReference:
        json["buyer_reference"] != null
          ? decodeString(json["buyer_reference"], path, "buyer_reference")
          : json["buyer_reference"],
      connectedAccountId:
        json["connected_account_id"] != null
          ? decodeString(json["connected_account_id"], path, "connected_account_id")
          : json["connected_account_id"],
      currency:
        json["currency"] != null
          ? CurrencySerializer.parse(json["currency"], decodePath(path, "currency"))
          : json["currency"],
      customProperties: json["custom_properties"],
      customTaxes:
        json["custom_taxes"] != null
          ? decodeList(
              json["custom_taxes"],
              path,
              "custom_taxes",
              (item: any, p: string, i: number) =>
                CustomTaxRateSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      customerType:
        json["customer_type"] != null
          ? CustomerTypeSerializer.parse(
              json["customer_type"],
              decodePath(path, "customer_type")
            )
          : undefined,
      electronicAddress:
        json["electronic_address"] != null
          ? ElectronicAddressSerializer.parse(
              json["electronic_address"],
              decodePath(path, "electronic_address")
            )
          : json["electronic_address"],
      exemptionReason:
        json["exemption_reason"] != null
          ? decodeString(json["exemption_reason"], path, "exemption_reason")
          : json["exemption_reason"],
      firstName:
        json["first_name"] != null
          ? decodeString(json["first_name"], path, "first_name")
          : json["first_name"],
      invoicingEmails:
        json["invoicing_emails"] != null
          ? decodeList(
              json["invoicing_emails"],
              path,
              "invoicing_emails",
              (item: any, p: string, i: number) => decodeString(item, p, i)
            )
          : undefined,
      invoicingEntityId:
        json["invoicing_entity_id"] != null
          ? InvoicingEntityIdSerializer.parse(
              json["invoicing_entity_id"],
              decodePath(path, "invoicing_entity_id")
            )
          : json["invoicing_entity_id"],
      invoicingLanguage:
        json["invoicing_language"] != null
          ? decodeString(json["invoicing_language"], path, "invoicing_language")
          : json["invoicing_language"],
      isTaxExempt:
        json["is_tax_exempt"] != null
          ? decodeBoolean(json["is_tax_exempt"], path, "is_tax_exempt")
          : json["is_tax_exempt"],
      lastName:
        json["last_name"] != null
          ? decodeString(json["last_name"], path, "last_name")
          : json["last_name"],
      legalNumber:
        json["legal_number"] != null
          ? decodeString(json["legal_number"], path, "legal_number")
          : json["legal_number"],
      name: json["name"] != null ? decodeString(json["name"], path, "name") : undefined,
      phone:
        json["phone"] != null
          ? decodeString(json["phone"], path, "phone")
          : json["phone"],
      preferredLocales:
        json["preferred_locales"] != null
          ? decodeList(
              json["preferred_locales"],
              path,
              "preferred_locales",
              (item: any, p: string, i: number) => decodeString(item, p, i)
            )
          : json["preferred_locales"],
      shippingAddress:
        json["shipping_address"] != null
          ? ShippingAddressSerializer.parse(
              json["shipping_address"],
              decodePath(path, "shipping_address")
            )
          : json["shipping_address"],
      signupProductFamilyId:
        json["signup_product_family_id"] != null
          ? decodeString(
              json["signup_product_family_id"],
              path,
              "signup_product_family_id"
            )
          : json["signup_product_family_id"],
      subscribeToSignupPlan:
        json["subscribe_to_signup_plan"] != null
          ? decodeBoolean(
              json["subscribe_to_signup_plan"],
              path,
              "subscribe_to_signup_plan"
            )
          : undefined,
      vatNumber:
        json["vat_number"] != null
          ? decodeString(json["vat_number"], path, "vat_number")
          : json["vat_number"],
    };
  },

  serialize(value: CustomerCreateRequest): any {
    return {
      ...extraProperties(value, [
        "alias",
        "billingAddress",
        "billingEmail",
        "buyerReference",
        "connectedAccountId",
        "currency",
        "customProperties",
        "customTaxes",
        "customerType",
        "electronicAddress",
        "exemptionReason",
        "firstName",
        "invoicingEmails",
        "invoicingEntityId",
        "invoicingLanguage",
        "isTaxExempt",
        "lastName",
        "legalNumber",
        "name",
        "phone",
        "preferredLocales",
        "shippingAddress",
        "signupProductFamilyId",
        "subscribeToSignupPlan",
        "vatNumber",
      ]),
      alias: value.alias,
      billing_address:
        value.billingAddress != null
          ? AddressSerializer.serialize(value.billingAddress)
          : value.billingAddress,
      billing_email: value.billingEmail,
      buyer_reference: value.buyerReference,
      connected_account_id: value.connectedAccountId,
      currency:
        value.currency != null
          ? CurrencySerializer.serialize(value.currency)
          : value.currency,
      custom_properties: value.customProperties,
      custom_taxes:
        value.customTaxes != null
          ? value.customTaxes.map((item: any) => CustomTaxRateSerializer.serialize(item))
          : undefined,
      customer_type:
        value.customerType != null
          ? CustomerTypeSerializer.serialize(value.customerType)
          : undefined,
      electronic_address:
        value.electronicAddress != null
          ? ElectronicAddressSerializer.serialize(value.electronicAddress)
          : value.electronicAddress,
      exemption_reason: value.exemptionReason,
      first_name: value.firstName,
      invoicing_emails: value.invoicingEmails,
      invoicing_entity_id:
        value.invoicingEntityId != null
          ? InvoicingEntityIdSerializer.serialize(value.invoicingEntityId)
          : value.invoicingEntityId,
      invoicing_language: value.invoicingLanguage,
      is_tax_exempt: value.isTaxExempt,
      last_name: value.lastName,
      legal_number: value.legalNumber,
      name: value.name,
      phone: value.phone,
      preferred_locales: value.preferredLocales,
      shipping_address:
        value.shippingAddress != null
          ? ShippingAddressSerializer.serialize(value.shippingAddress)
          : value.shippingAddress,
      signup_product_family_id: value.signupProductFamilyId,
      subscribe_to_signup_plan: value.subscribeToSignupPlan,
      vat_number: value.vatNumber,
    };
  },
};
