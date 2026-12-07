// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeInteger,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type Address, AddressSerializer } from "./address.js";
import { type CountryCode, CountryCodeSerializer } from "./countryCode.js";
import {
  type InvoicingEntityId,
  InvoicingEntityIdSerializer,
} from "./invoicingEntityId.js";
/**
 * A legal entity the tenant invoices from: the seller its invoices and credit notes print, with
 * its own numbering, currency of account and payment providers.
 */
export interface InvoicingEntity {
  /** ISO 4217: the currency its books are kept in. */
  accountingCurrency: string;
  /** Its address, as its documents print it. */
  address: Address;
  /** ISO 3166-1 alpha-2: where it is established, which its tax follows. */
  country: CountryCode;
  /**
   * The tenant's default: the one a customer created without `invoicing.entity` is invoiced
   * from. One entity of a tenant exactly.
   */
  default: boolean;
  /** Its id, `ive_…`: what a customer's `invoicing.entity` names. */
  id: InvoicingEntityId;
  /** The seller's legal name, as its documents print it. */
  legalName: string;
  /** Its national register identifier (SIREN/SIRET, HRB…). */
  legalNumber?: string | undefined;
  /**
   * Days an invoice is due after it is issued, unless its customer or subscription says
   * otherwise.
   */
  netTerms: number;
  /** Its VAT or tax registration number. */
  vatNumber?: string | undefined;
}

/** Converts `InvoicingEntity` values from (`parse`) and to (`serialize`) their JSON form. */
export const InvoicingEntitySerializer = {
  parse(json: any, path = "$"): InvoicingEntity {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "accounting_currency",
        "address",
        "country",
        "default",
        "id",
        "legal_name",
        "legal_number",
        "net_terms",
        "vat_number",
      ]),
      accountingCurrency: decodeString(
        json["accounting_currency"],
        path,
        "accounting_currency"
      ),
      address: AddressSerializer.parse(json["address"], decodePath(path, "address")),
      country: CountryCodeSerializer.parse(json["country"], decodePath(path, "country")),
      default: decodeBoolean(json["default"], path, "default"),
      id: InvoicingEntityIdSerializer.parse(json["id"], decodePath(path, "id")),
      legalName: decodeString(json["legal_name"], path, "legal_name"),
      legalNumber:
        json["legal_number"] != null
          ? decodeString(json["legal_number"], path, "legal_number")
          : undefined,
      netTerms: decodeInteger(json["net_terms"], path, "net_terms"),
      vatNumber:
        json["vat_number"] != null
          ? decodeString(json["vat_number"], path, "vat_number")
          : undefined,
    };
  },

  serialize(value: InvoicingEntity): any {
    return {
      ...extraProperties(value, [
        "accountingCurrency",
        "address",
        "country",
        "default",
        "id",
        "legalName",
        "legalNumber",
        "netTerms",
        "vatNumber",
      ]),
      accounting_currency: value.accountingCurrency,
      address: AddressSerializer.serialize(value.address),
      country: CountryCodeSerializer.serialize(value.country),
      default: value.default,
      id: InvoicingEntityIdSerializer.serialize(value.id),
      legal_name: value.legalName,
      legal_number: value.legalNumber,
      net_terms: value.netTerms,
      vat_number: value.vatNumber,
    };
  },
};
