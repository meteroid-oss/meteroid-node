// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath } from "../decode.js";
import { type DatedAddOn, DatedAddOnSerializer } from "./datedAddOn.js";
import { type DatedDiscount, DatedDiscountSerializer } from "./datedDiscount.js";
import { type Phase, PhaseSerializer } from "./phase.js";
import { type ProjectionOut, ProjectionOutSerializer } from "./projectionOut.js";
import { type Term, TermSerializer } from "./term.js";

export interface Timeline {
  addOns: DatedAddOn[];
  discounts: DatedDiscount[];
  /** In order; a creation's phase at offset 0 included, from the billing start. */
  phases: Phase[];
  projection: ProjectionOut;
  term: Term | null;
}

/** Converts `Timeline` values from (`parse`) and to (`serialize`) their JSON form. */
export const TimelineSerializer = {
  parse(json: any, path = "$"): Timeline {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["add_ons", "discounts", "phases", "projection", "term"]),
      addOns: decodeList(
        json["add_ons"],
        path,
        "add_ons",
        (item: any, p: string, i: number) =>
          DatedAddOnSerializer.parse(item, decodePath(p, i))
      ),
      discounts: decodeList(
        json["discounts"],
        path,
        "discounts",
        (item: any, p: string, i: number) =>
          DatedDiscountSerializer.parse(item, decodePath(p, i))
      ),
      phases: decodeList(
        json["phases"],
        path,
        "phases",
        (item: any, p: string, i: number) => PhaseSerializer.parse(item, decodePath(p, i))
      ),
      projection: ProjectionOutSerializer.parse(
        json["projection"],
        decodePath(path, "projection")
      ),
      term:
        json["term"] != null
          ? TermSerializer.parse(json["term"], decodePath(path, "term"))
          : json["term"],
    };
  },

  serialize(value: Timeline): any {
    return {
      ...extraProperties(value, ["addOns", "discounts", "phases", "projection", "term"]),
      add_ons: value.addOns.map((item: any) => DatedAddOnSerializer.serialize(item)),
      discounts: value.discounts.map((item: any) =>
        DatedDiscountSerializer.serialize(item)
      ),
      phases: value.phases.map((item: any) => PhaseSerializer.serialize(item)),
      projection: ProjectionOutSerializer.serialize(value.projection),
      term: value.term != null ? TermSerializer.serialize(value.term) : value.term,
    };
  },
};
