// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath, decodeString } from "../decode.js";
import {
  type CreditOveragePrice,
  CreditOveragePriceSerializer,
} from "./creditOveragePrice.js";
import {
  type GrantedCreditAmount,
  GrantedCreditAmountSerializer,
} from "./grantedCreditAmount.js";
/**
 * What a plan version's or an add-on's credit charges grant of a limit's credit unit. Read
 * only: the credits are written on the charges.
 */
export interface GrantedCredits {
  /** Those granted once, on the subscription's first invoice; absent without one. */
  once?: GrantedCreditAmount | null | undefined;
  /**
   * A plan version's, when the feature allows overage: one per currency its usage in the
   * unit is priced in.
   */
  overagePrices?: CreditOveragePrice[] | undefined;
  /** Included credits and credit packs granted every billing period; absent without one. */
  perCycle?: GrantedCreditAmount | null | undefined;
  /** The credit unit, by code. */
  unit: string;
}

/** Converts `GrantedCredits` values from (`parse`) and to (`serialize`) their JSON form. */
export const GrantedCreditsSerializer = {
  parse(json: any, path = "$"): GrantedCredits {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["once", "overage_prices", "per_cycle", "unit"]),
      once:
        json["once"] != null
          ? GrantedCreditAmountSerializer.parse(json["once"], decodePath(path, "once"))
          : json["once"],
      overagePrices:
        json["overage_prices"] != null
          ? decodeList(
              json["overage_prices"],
              path,
              "overage_prices",
              (item: any, p: string, i: number) =>
                CreditOveragePriceSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      perCycle:
        json["per_cycle"] != null
          ? GrantedCreditAmountSerializer.parse(
              json["per_cycle"],
              decodePath(path, "per_cycle")
            )
          : json["per_cycle"],
      unit: decodeString(json["unit"], path, "unit"),
    };
  },

  serialize(value: GrantedCredits): any {
    return {
      ...extraProperties(value, ["once", "overagePrices", "perCycle", "unit"]),
      once:
        value.once != null
          ? GrantedCreditAmountSerializer.serialize(value.once)
          : value.once,
      overage_prices:
        value.overagePrices != null
          ? value.overagePrices.map((item: any) =>
              CreditOveragePriceSerializer.serialize(item)
            )
          : undefined,
      per_cycle:
        value.perCycle != null
          ? GrantedCreditAmountSerializer.serialize(value.perCycle)
          : value.perCycle,
      unit: value.unit,
    };
  },
};
