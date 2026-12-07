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
/**
 * A JSON merge patch of a customer (RFC 7396): a field left out is unchanged, `null` clears it,
 * an object (an address, `tax`, `invoicing`, `custom_properties`) is merged field by field, a
 * list is replaced. Every field of the customer as written may be sent.
 */
export interface UpdateCustomer {
  /** Recorded as on create: a first touch already recorded is kept. */
  acquisition?: Acquisition | null | undefined;
  /** Merged part by part; `null` removes the address. */
  billingAddress?: Address | null | undefined;
  /**
   * One of the tenant's currencies (ISO 4217). Replaced only while the customer has no live
   * subscription, finalized invoice or credits in it; never removed.
   */
  currency?: string | null | undefined;
  /** Merged by key: `null` removes a property. */
  customProperties?: { [key: string]: unknown } | null | undefined;
  /** The billing email. */
  email?: string | null | undefined;
  /** The integrator's own id, unique per tenant; `null` removes it. */
  externalId?: string | null | undefined;
  /** The person's given name. */
  firstName?: string | null | undefined;
  /** Merged field by field; `emails` and `preferred_locales` are replaced. */
  invoicing?: CustomerInvoicingInput | null | undefined;
  /** The person's family name. */
  lastName?: string | null | undefined;
  /** A company's name, 1 to 255 characters. */
  name?: string | null | undefined;
  /** The customer's phone number. */
  phone?: string | null | undefined;
  /** Merged field by field; `null` removes it. */
  shippingAddress?: ShippingAddress | null | undefined;
  /** Merged field by field; `custom_rates` is replaced. */
  tax?: CustomerTaxInput | null | undefined;
  /** A company or a person. */
  type?: CustomerKind | null | undefined;
}

/** Converts `UpdateCustomer` values from (`parse`) and to (`serialize`) their JSON form. */
export const UpdateCustomerSerializer = {
  parse(json: any, path = "$"): UpdateCustomer {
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
          : json["invoicing"],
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
      tax:
        json["tax"] != null
          ? CustomerTaxInputSerializer.parse(json["tax"], decodePath(path, "tax"))
          : json["tax"],
      type:
        json["type"] != null
          ? CustomerKindSerializer.parse(json["type"], decodePath(path, "type"))
          : json["type"],
    };
  },

  serialize(value: UpdateCustomer): any {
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
          : value.invoicing,
      last_name: value.lastName,
      name: value.name,
      phone: value.phone,
      shipping_address:
        value.shippingAddress != null
          ? ShippingAddressSerializer.serialize(value.shippingAddress)
          : value.shippingAddress,
      tax:
        value.tax != null ? CustomerTaxInputSerializer.serialize(value.tax) : value.tax,
      type:
        value.type != null ? CustomerKindSerializer.serialize(value.type) : value.type,
    };
  },
};
