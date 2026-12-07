// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath, decodeString } from "../decode.js";
import {
  type ElectronicAddress,
  ElectronicAddressSerializer,
} from "./electronicAddress.js";
import {
  type InvoicingEntityId,
  InvoicingEntityIdSerializer,
} from "./invoicingEntityId.js";
/** How the customer's invoices are issued and sent. */
export interface CustomerInvoicing {
  /** The reference the customer routes invoices by (a Leitweg-ID), BT-10 of an e-invoice. */
  buyerReference?: string | undefined;
  /** Where the customer receives e-invoices, BT-49 of an e-invoice. */
  electronicAddress?: ElectronicAddress | undefined;
  /** Where invoices are sent, beside `email`. */
  emails: string[];
  /** The invoicing entity issuing them (`GET /api/v2/invoicing-entities/{id}`). */
  entity: InvoicingEntityId;
  /** Document languages, most preferred first (BCP 47); empty follows the invoicing entity. */
  preferredLocales: string[];
}

/** Converts `CustomerInvoicing` values from (`parse`) and to (`serialize`) their JSON form. */
export const CustomerInvoicingSerializer = {
  parse(json: any, path = "$"): CustomerInvoicing {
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
          : undefined,
      electronicAddress:
        json["electronic_address"] != null
          ? ElectronicAddressSerializer.parse(
              json["electronic_address"],
              decodePath(path, "electronic_address")
            )
          : undefined,
      emails: decodeList(
        json["emails"],
        path,
        "emails",
        (item: any, p: string, i: number) => decodeString(item, p, i)
      ),
      entity: InvoicingEntityIdSerializer.parse(
        json["entity"],
        decodePath(path, "entity")
      ),
      preferredLocales: decodeList(
        json["preferred_locales"],
        path,
        "preferred_locales",
        (item: any, p: string, i: number) => decodeString(item, p, i)
      ),
    };
  },

  serialize(value: CustomerInvoicing): any {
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
          : undefined,
      emails: value.emails,
      entity: InvoicingEntityIdSerializer.serialize(value.entity),
      preferred_locales: value.preferredLocales,
    };
  },
};
