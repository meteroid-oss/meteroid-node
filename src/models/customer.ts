// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeDateTime,
  decodeMap,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type Acquisition, AcquisitionSerializer } from "./acquisition.js";
import { type Address, AddressSerializer } from "./address.js";
import { type CustomerId, CustomerIdSerializer } from "./customerId.js";
import {
  type CustomerInvoicing,
  CustomerInvoicingSerializer,
} from "./customerInvoicing.js";
import { type CustomerKind, CustomerKindSerializer } from "./customerKind.js";
import { type CustomerTax, CustomerTaxSerializer } from "./customerTax.js";
import { type ShippingAddress, ShippingAddressSerializer } from "./shippingAddress.js";
/** A customer: who is billed, in one currency, with its addresses, tax and invoicing settings. */
export interface Customer {
  /** Where the customer came from; absent when nothing was recorded. */
  acquisition?: Acquisition | undefined;
  /** Archived: kept, with what is linked to it, but left out of lists unless asked. */
  archived: boolean;
  /** When it was archived; absent on a live customer. */
  archivedAt?: Date | undefined;
  /** The address printed on its invoices, which its tax is computed from. */
  billingAddress?: Address | undefined;
  /** When it was created. */
  createdAt: Date;
  /**
   * What the customer is billed in (ISO 4217); absent until its first subscription, invoice
   * or wallet credit sets it.
   */
  currency?: string | undefined;
  /** Values of the tenant's customer properties, by key. */
  customProperties: { [key: string]: unknown };
  /** The billing email. */
  email?: string | undefined;
  /** The integrator's own id, unique per tenant; paths take it as the id does. */
  externalId?: string | undefined;
  /** The person's given name; with `last_name`, an individual's name. */
  firstName?: string | undefined;
  /** The customer's id; paths take it, or the external id. */
  id: CustomerId;
  /** How the customer's invoices are issued and sent. */
  invoicing: CustomerInvoicing;
  /** The person's family name; with `first_name`, an individual's name. */
  lastName?: string | undefined;
  /** A company's name, or a person's full name. */
  name: string;
  /** The customer's phone number, as written. */
  phone?: string | undefined;
  /** Where goods are shipped. */
  shippingAddress?: ShippingAddress | undefined;
  /** How the customer is taxed, and the identifiers its invoices carry. */
  tax: CustomerTax;
  /** A company or a person. */
  type: CustomerKind;
  /** When it last changed. */
  updatedAt: Date;
}

/** Converts `Customer` values from (`parse`) and to (`serialize`) their JSON form. */
export const CustomerSerializer = {
  parse(json: any, path = "$"): Customer {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "acquisition",
        "archived",
        "archived_at",
        "billing_address",
        "created_at",
        "currency",
        "custom_properties",
        "email",
        "external_id",
        "first_name",
        "id",
        "invoicing",
        "last_name",
        "name",
        "phone",
        "shipping_address",
        "tax",
        "type",
        "updated_at",
      ]),
      acquisition:
        json["acquisition"] != null
          ? AcquisitionSerializer.parse(
              json["acquisition"],
              decodePath(path, "acquisition")
            )
          : undefined,
      archived: decodeBoolean(json["archived"], path, "archived"),
      archivedAt:
        json["archived_at"] != null
          ? decodeDateTime(json["archived_at"], path, "archived_at")
          : undefined,
      billingAddress:
        json["billing_address"] != null
          ? AddressSerializer.parse(
              json["billing_address"],
              decodePath(path, "billing_address")
            )
          : undefined,
      createdAt: decodeDateTime(json["created_at"], path, "created_at"),
      currency:
        json["currency"] != null
          ? decodeString(json["currency"], path, "currency")
          : undefined,
      customProperties: decodeMap(
        json["custom_properties"],
        path,
        "custom_properties",
        (entry: any) => entry
      ),
      email:
        json["email"] != null ? decodeString(json["email"], path, "email") : undefined,
      externalId:
        json["external_id"] != null
          ? decodeString(json["external_id"], path, "external_id")
          : undefined,
      firstName:
        json["first_name"] != null
          ? decodeString(json["first_name"], path, "first_name")
          : undefined,
      id: CustomerIdSerializer.parse(json["id"], decodePath(path, "id")),
      invoicing: CustomerInvoicingSerializer.parse(
        json["invoicing"],
        decodePath(path, "invoicing")
      ),
      lastName:
        json["last_name"] != null
          ? decodeString(json["last_name"], path, "last_name")
          : undefined,
      name: decodeString(json["name"], path, "name"),
      phone:
        json["phone"] != null ? decodeString(json["phone"], path, "phone") : undefined,
      shippingAddress:
        json["shipping_address"] != null
          ? ShippingAddressSerializer.parse(
              json["shipping_address"],
              decodePath(path, "shipping_address")
            )
          : undefined,
      tax: CustomerTaxSerializer.parse(json["tax"], decodePath(path, "tax")),
      type: CustomerKindSerializer.parse(json["type"], decodePath(path, "type")),
      updatedAt: decodeDateTime(json["updated_at"], path, "updated_at"),
    };
  },

  serialize(value: Customer): any {
    return {
      ...extraProperties(value, [
        "acquisition",
        "archived",
        "archivedAt",
        "billingAddress",
        "createdAt",
        "currency",
        "customProperties",
        "email",
        "externalId",
        "firstName",
        "id",
        "invoicing",
        "lastName",
        "name",
        "phone",
        "shippingAddress",
        "tax",
        "type",
        "updatedAt",
      ]),
      acquisition:
        value.acquisition != null
          ? AcquisitionSerializer.serialize(value.acquisition)
          : undefined,
      archived: value.archived,
      archived_at: value.archivedAt,
      billing_address:
        value.billingAddress != null
          ? AddressSerializer.serialize(value.billingAddress)
          : undefined,
      created_at: value.createdAt,
      currency: value.currency,
      custom_properties: value.customProperties,
      email: value.email,
      external_id: value.externalId,
      first_name: value.firstName,
      id: CustomerIdSerializer.serialize(value.id),
      invoicing: CustomerInvoicingSerializer.serialize(value.invoicing),
      last_name: value.lastName,
      name: value.name,
      phone: value.phone,
      shipping_address:
        value.shippingAddress != null
          ? ShippingAddressSerializer.serialize(value.shippingAddress)
          : undefined,
      tax: CustomerTaxSerializer.serialize(value.tax),
      type: CustomerKindSerializer.serialize(value.type),
      updated_at: value.updatedAt,
    };
  },
};
