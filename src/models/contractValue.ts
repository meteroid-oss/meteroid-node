// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeList, decodeObject } from "../decode.js";
/** What the subscription the quote converts to is worth, in minor units, before tax and usage. */
export interface ContractValue {
  /** A year's worth of `total`. */
  annual: number;
  /** `total` with the minimum commitments' shortfalls at no usage. */
  committedTotal: number;
  /** The months valued: the term, else at least the first year and the last phase's. */
  months: number;
  /** By phase of the price schedule; none for an open-ended last phase. */
  phases: (number | null)[];
  /** From its start to its end; absent when it has none. */
  termMonths?: number | undefined;
  total: number;
  /** By contract year from the start; the last one may be partial. */
  years: number[];
}

/** Converts `ContractValue` values from (`parse`) and to (`serialize`) their JSON form. */
export const ContractValueSerializer = {
  parse(json: any, path = "$"): ContractValue {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "annual",
        "committed_total",
        "months",
        "phases",
        "term_months",
        "total",
        "years",
      ]),
      annual: decodeInteger(json["annual"], path, "annual"),
      committedTotal: decodeInteger(json["committed_total"], path, "committed_total"),
      months: decodeInteger(json["months"], path, "months"),
      phases: decodeList(
        json["phases"],
        path,
        "phases",
        (item: any, p: string, i: number) =>
          item == null ? null : decodeInteger(item, p, i)
      ),
      termMonths:
        json["term_months"] != null
          ? decodeInteger(json["term_months"], path, "term_months")
          : undefined,
      total: decodeInteger(json["total"], path, "total"),
      years: decodeList(json["years"], path, "years", (item: any, p: string, i: number) =>
        decodeInteger(item, p, i)
      ),
    };
  },

  serialize(value: ContractValue): any {
    return {
      ...extraProperties(value, [
        "annual",
        "committedTotal",
        "months",
        "phases",
        "termMonths",
        "total",
        "years",
      ]),
      annual: value.annual,
      committed_total: value.committedTotal,
      months: value.months,
      phases: value.phases,
      term_months: value.termMonths,
      total: value.total,
      years: value.years,
    };
  },
};
