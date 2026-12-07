// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeInteger,
  decodeMap,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import {
  type ChangeCheckoutInput,
  ChangeCheckoutInputSerializer,
} from "./changeCheckoutInput.js";
import { type When, WhenSerializer } from "./when.js";
/** A move to another plan, option or version. */
export interface ChangePlan {
  /**
   * Sold at a checkout: when the change is an immediate upgrade and the customer can pay
   * online, it is not made yet; the answer is `checkout_required` with the `checkout` to send
   * the customer to, and the change is made once it is paid. Otherwise the change is made as
   * without it. Not with `prices`: a checkout sells the plan's own prices.
   */
  checkout?: ChangeCheckoutInput | null | undefined;
  /** Levels on the new plan, by product code; the level held when the new plan sells it. */
  levels?: { [key: string]: string } | undefined;
  /**
   * The option's alias. Left out: the subscription's own alias when the new version sells it in
   * the subscription's currency, else the option billing on the same period, else the first
   * sold there. A subscription never changes currency: a version not sold in it is refused.
   */
  option?: string | null | undefined;
  /** The plan moved to, by code or id. */
  plan: string;
  /**
   * Prices on the new plan, by product code: a charge priced by one amount (a rate, a seat,
   * a capacity) at its own price, a decimal in the subscription's currency, over the list
   * price.
   */
  prices?: { [key: string]: string } | undefined;
  /** Seat counts on the new plan, by managed quantity code; the counts held when left out. */
  quantities?: { [key: string]: string } | undefined;
  /** A published version's number; the active one when left out. */
  version?: number | null | undefined;
  /**
   * Required: `immediate` or `period_end`; a downgrade at the period's end only. Left out on a
   * subscription billing nothing (a free plan, no period to wait for): `immediate`.
   */
  when?: When | null | undefined;
}

/** Converts `ChangePlan` values from (`parse`) and to (`serialize`) their JSON form. */
export const ChangePlanSerializer = {
  parse(json: any, path = "$"): ChangePlan {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "checkout",
        "levels",
        "option",
        "plan",
        "prices",
        "quantities",
        "version",
        "when",
      ]),
      checkout:
        json["checkout"] != null
          ? ChangeCheckoutInputSerializer.parse(
              json["checkout"],
              decodePath(path, "checkout")
            )
          : json["checkout"],
      levels:
        json["levels"] != null
          ? decodeMap(
              json["levels"],
              path,
              "levels",
              (entry: any, p: string, key: string) => decodeString(entry, p, key)
            )
          : undefined,
      option:
        json["option"] != null
          ? decodeString(json["option"], path, "option")
          : json["option"],
      plan: decodeString(json["plan"], path, "plan"),
      prices:
        json["prices"] != null
          ? decodeMap(
              json["prices"],
              path,
              "prices",
              (entry: any, p: string, key: string) => decodeString(entry, p, key)
            )
          : undefined,
      quantities:
        json["quantities"] != null
          ? decodeMap(
              json["quantities"],
              path,
              "quantities",
              (entry: any, p: string, key: string) => decodeString(entry, p, key)
            )
          : undefined,
      version:
        json["version"] != null
          ? decodeInteger(json["version"], path, "version")
          : json["version"],
      when:
        json["when"] != null
          ? WhenSerializer.parse(json["when"], decodePath(path, "when"))
          : json["when"],
    };
  },

  serialize(value: ChangePlan): any {
    return {
      ...extraProperties(value, [
        "checkout",
        "levels",
        "option",
        "plan",
        "prices",
        "quantities",
        "version",
        "when",
      ]),
      checkout:
        value.checkout != null
          ? ChangeCheckoutInputSerializer.serialize(value.checkout)
          : value.checkout,
      levels: value.levels,
      option: value.option,
      plan: value.plan,
      prices: value.prices,
      quantities: value.quantities,
      version: value.version,
      when: value.when != null ? WhenSerializer.serialize(value.when) : value.when,
    };
  },
};
