// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath, decodeString } from "../decode.js";
import {
  type ElectronicAddress,
  ElectronicAddressSerializer,
} from "./electronicAddress.js";
/** How the customer's invoices are issued and sent, as written; every field may be left out. */
export interface CustomerInvoicingInput {
  /** The reference the customer routes invoices by (a Leitweg-ID), BT-10 of an e-invoice. */
  buyerReference?: string | null | undefined;
  /** Where the customer receives e-invoices (BT-49). */
  electronicAddress?: ElectronicAddress | null | undefined;
  /** Where invoices are sent, beside `email`; blank ones are dropped. */
  emails?: string[] | undefined;
  /**
   * The invoicing entity, by id (`GET /api/v2/invoicing-entities`); the tenant's default when
   * left out.
   */
  entity?: string | null | undefined;
  /**
   * BCP 47 tags, most preferred first; one at least must be a language invoices are rendered
   * in.
   */
  preferredLocales?: string[] | undefined;
}

/** Converts `CustomerInvoicingInput` values from (`parse`) and to (`serialize`) their JSON form. */
export const CustomerInvoicingInputSerializer = {
  parse(json: any, path = "$"): CustomerInvoicingInput {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "buyer_reference",
        "electronic_address",
        "emails",
        "entity",
        "preferred_locales",
      ]),
      buyerReference:
        json["buyer_reference"] != null
          ? decodeString(json["buyer_reference"], path, "buyer_reference")
          : json["buyer_reference"],
      electronicAddress:
        json["electronic_address"] != null
          ? ElectronicAddressSerializer.parse(
              json["electronic_address"],
              decodePath(path, "electronic_address")
            )
          : json["electronic_address"],
      emails:
        json["emails"] != null
          ? decodeList(
              json["emails"],
              path,
              "emails",
              (item: any, p: string, i: number) => decodeString(item, p, i)
            )
          : undefined,
      entity:
        json["entity"] != null
          ? decodeString(json["entity"], path, "entity")
          : json["entity"],
      preferredLocales:
        json["preferred_locales"] != null
          ? decodeList(
              json["preferred_locales"],
              path,
              "preferred_locales",
              (item: any, p: string, i: number) => decodeString(item, p, i)
            )
          : undefined,
    };
  },

  serialize(value: CustomerInvoicingInput): any {
    return {
      ...extraProperties(value, [
        "buyerReference",
        "electronicAddress",
        "emails",
        "entity",
        "preferredLocales",
      ]),
      buyer_reference: value.buyerReference,
      electronic_address:
        value.electronicAddress != null
          ? ElectronicAddressSerializer.serialize(value.electronicAddress)
          : value.electronicAddress,
      emails: value.emails,
      entity: value.entity,
      preferred_locales: value.preferredLocales,
    };
  },
};
