// this file is @generated
import { extraProperties } from "../json.js";
import { decodeMap, decodeObject, decodePath, decodeString } from "../decode.js";
import { type Acquisition, AcquisitionSerializer } from "./acquisition.js";
import { type Address, AddressSerializer } from "./address.js";
import {
  type CustomerInvoicingInput,
  CustomerInvoicingInputSerializer,
} from "./customerInvoicingInput.js";
import { type CustomerKind, CustomerKindSerializer } from "./customerKind.js";
import { type CustomerTaxInput, CustomerTaxInputSerializer } from "./customerTaxInput.js";
import { type ShippingAddress, ShippingAddressSerializer } from "./shippingAddress.js";
import { type SignupInput, SignupInputSerializer } from "./signupInput.js";
/**
 * A customer as written: the body of `POST /customers`, and what a merge patch of
 * `PATCH /customers/{id_or_external_id}` applies to.
 */
export interface CreateCustomer {
  /** Where the customer came from. */
  acquisition?: Acquisition | null | undefined;
  /** The address printed on its invoices; an individual needs one with a `country`. */
  billingAddress?: Address | null | undefined;
  /**
   * One of the tenant's currencies (ISO 4217), read in upper case. Omitted: the customer's
   * first subscription, invoice or wallet credit sets it.
   */
  currency?: string | null | undefined;
  /**
   * Values of the tenant's customer properties, by key, checked against their definitions
   * (`GET /custom-property-definitions`).
   */
  customProperties?: { [key: string]: unknown } | null | undefined;
  /** The billing email. */
  email?: string | null | undefined;
  /**
   * The integrator's own id, unique per tenant (`409 code_taken` when another customer has
   * it), which paths then take. 1 to 255 bytes, never starting like a customer id (`cus_`).
   */
  externalId?: string | null | undefined;
  /** The person's given name; required, with `last_name`, for an individual. */
  firstName?: string | null | undefined;
  /**
   * How its invoices are issued and sent; the tenant's default invoicing entity when left
   * out.
   */
  invoicing?: CustomerInvoicingInput | undefined;
  /** The person's family name; required, with `first_name`, for an individual. */
  lastName?: string | null | undefined;
  /**
   * Required for a company, 1 to 255 characters; a person's is made of `first_name` and
   * `last_name`.
   */
  name?: string | null | undefined;
  /** The customer's phone number, kept as written. */
  phone?: string | null | undefined;
  /** Where goods are shipped. */
  shippingAddress?: ShippingAddress | null | undefined;
  /**
   * On creation only: subscribes the customer to a product family's sign-up plan, both
   * written or neither. Needs the portal self-service feature, and a restricted key the
   * subscriptions write permission as well.
   */
  signup?: SignupInput | null | undefined;
  /** How the customer is taxed; taxable, with no identifier, when left out. */
  tax?: CustomerTaxInput | undefined;
  /** A company or a person; `company` by default. */
  type?: CustomerKind | undefined;
}

/** Converts `CreateCustomer` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreateCustomerSerializer = {
  parse(json: any, path = "$"): CreateCustomer {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "acquisition",
        "billing_address",
        "currency",
        "custom_properties",
        "email",
        "external_id",
        "first_name",
        "invoicing",
        "last_name",
        "name",
        "phone",
        "shipping_address",
        "signup",
        "tax",
        "type",
      ]),
      acquisition:
        json["acquisition"] != null
          ? AcquisitionSerializer.parse(
              json["acquisition"],
              decodePath(path, "acquisition")
            )
          : json["acquisition"],
      billingAddress:
        json["billing_address"] != null
          ? AddressSerializer.parse(
              json["billing_address"],
              decodePath(path, "billing_address")
            )
          : json["billing_address"],
      currency:
        json["currency"] != null
          ? decodeString(json["currency"], path, "currency")
          : json["currency"],
      customProperties:
        json["custom_properties"] != null
          ? decodeMap(
              json["custom_properties"],
              path,
              "custom_properties",
              (entry: any) => entry
            )
          : json["custom_properties"],
      email:
        json["email"] != null
          ? decodeString(json["email"], path, "email")
          : json["email"],
      externalId:
        json["external_id"] != null
          ? decodeString(json["external_id"], path, "external_id")
          : json["external_id"],
      firstName:
        json["first_name"] != null
          ? decodeString(json["first_name"], path, "first_name")
          : json["first_name"],
      invoicing:
        json["invoicing"] != null
          ? CustomerInvoicingInputSerializer.parse(
              json["invoicing"],
              decodePath(path, "invoicing")
            )
          : undefined,
      lastName:
        json["last_name"] != null
          ? decodeString(json["last_name"], path, "last_name")
          : json["last_name"],
      name:
        json["name"] != null ? decodeString(json["name"], path, "name") : json["name"],
      phone:
        json["phone"] != null
          ? decodeString(json["phone"], path, "phone")
          : json["phone"],
      shippingAddress:
        json["shipping_address"] != null
          ? ShippingAddressSerializer.parse(
              json["shipping_address"],
              decodePath(path, "shipping_address")
            )
          : json["shipping_address"],
      signup:
        json["signup"] != null
          ? SignupInputSerializer.parse(json["signup"], decodePath(path, "signup"))
          : json["signup"],
      tax:
        json["tax"] != null
          ? CustomerTaxInputSerializer.parse(json["tax"], decodePath(path, "tax"))
          : undefined,
      type:
        json["type"] != null
          ? CustomerKindSerializer.parse(json["type"], decodePath(path, "type"))
          : undefined,
    };
  },

  serialize(value: CreateCustomer): any {
    return {
      ...extraProperties(value, [
        "acquisition",
        "billingAddress",
        "currency",
        "customProperties",
        "email",
        "externalId",
        "firstName",
        "invoicing",
        "lastName",
        "name",
        "phone",
        "shippingAddress",
        "signup",
        "tax",
        "type",
      ]),
      acquisition:
        value.acquisition != null
          ? AcquisitionSerializer.serialize(value.acquisition)
          : value.acquisition,
      billing_address:
        value.billingAddress != null
          ? AddressSerializer.serialize(value.billingAddress)
          : value.billingAddress,
      currency: value.currency,
      custom_properties: value.customProperties,
      email: value.email,
      external_id: value.externalId,
      first_name: value.firstName,
      invoicing:
        value.invoicing != null
          ? CustomerInvoicingInputSerializer.serialize(value.invoicing)
          : undefined,
      last_name: value.lastName,
      name: value.name,
      phone: value.phone,
      shipping_address:
        value.shippingAddress != null
          ? ShippingAddressSerializer.serialize(value.shippingAddress)
          : value.shippingAddress,
      signup:
        value.signup != null
          ? SignupInputSerializer.serialize(value.signup)
          : value.signup,
      tax:
        value.tax != null ? CustomerTaxInputSerializer.serialize(value.tax) : undefined,
      type: value.type != null ? CustomerKindSerializer.serialize(value.type) : undefined,
    };
  },
};
