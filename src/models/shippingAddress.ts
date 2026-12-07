// this file is @generated
import { extraProperties } from "../json.js";
import { decodeBoolean, decodeObject, decodePath } from "../decode.js";
import { type Address, AddressSerializer } from "./address.js";
/** Where goods are shipped: the billing address, or another. */
export interface ShippingAddress {
  /** Where goods are shipped, when not to the billing address. */
  address?: Address | null | undefined;
  /** Goods are shipped to the billing address; `address` is then not read. `false` by default. */
  sameAsBilling?: boolean | undefined;
}

/** Converts `ShippingAddress` values from (`parse`) and to (`serialize`) their JSON form. */
export const ShippingAddressSerializer = {
  parse(json: any, path = "$"): ShippingAddress {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["address", "same_as_billing"]),
      address:
        json["address"] != null
          ? AddressSerializer.parse(json["address"], decodePath(path, "address"))
          : json["address"],
      sameAsBilling:
        json["same_as_billing"] != null
          ? decodeBoolean(json["same_as_billing"], path, "same_as_billing")
          : undefined,
    };
  },

  serialize(value: ShippingAddress): any {
    return {
      ...extraProperties(value, ["address", "sameAsBilling"]),
      address:
        value.address != null
          ? AddressSerializer.serialize(value.address)
          : value.address,
      same_as_billing: value.sameAsBilling,
    };
  },
};
