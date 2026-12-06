// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeInteger,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type PhaseAddOn, PhaseAddOnSerializer } from "./phaseAddOn.js";
import { type PhaseCharge, PhaseChargeSerializer } from "./phaseCharge.js";
import { type PhaseMinimum, PhaseMinimumSerializer } from "./phaseMinimum.js";
import { type PhasePlan, PhasePlanSerializer } from "./phasePlan.js";
import { type PhasePromotion, PhasePromotionSerializer } from "./phasePromotion.js";
import { type PhaseSeatFloor, PhaseSeatFloorSerializer } from "./phaseSeatFloor.js";
/**
 * A phase of a version's template, from `offset_months` after a subscription's billing start.
 * The version's own charges are named by product code (`plan_charge`) where the version bills
 * the product once, else by id.
 */
export interface PlanPhase {
  addOns: PhaseAddOn[];
  charges: PhaseCharge[];
  label?: string | undefined;
  minSeats: PhaseSeatFloor[];
  minimum: PhaseMinimum;
  offsetMonths: number;
  /** The plan switched to from the phase's start. */
  plan?: PhasePlan | undefined;
  promotions: PhasePromotion[];
}

/** Converts `PlanPhase` values from (`parse`) and to (`serialize`) their JSON form. */
export const PlanPhaseSerializer = {
  parse(json: any, path = "$"): PlanPhase {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "add_ons",
        "charges",
        "label",
        "min_seats",
        "minimum",
        "offset_months",
        "plan",
        "promotions",
      ]),
      addOns: decodeList(
        json["add_ons"],
        path,
        "add_ons",
        (item: any, p: string, i: number) =>
          PhaseAddOnSerializer.parse(item, decodePath(p, i))
      ),
      charges: decodeList(
        json["charges"],
        path,
        "charges",
        (item: any, p: string, i: number) =>
          PhaseChargeSerializer.parse(item, decodePath(p, i))
      ),
      label:
        json["label"] != null ? decodeString(json["label"], path, "label") : undefined,
      minSeats: decodeList(
        json["min_seats"],
        path,
        "min_seats",
        (item: any, p: string, i: number) =>
          PhaseSeatFloorSerializer.parse(item, decodePath(p, i))
      ),
      minimum: PhaseMinimumSerializer.parse(json["minimum"], decodePath(path, "minimum")),
      offsetMonths: decodeInteger(json["offset_months"], path, "offset_months"),
      plan:
        json["plan"] != null
          ? PhasePlanSerializer.parse(json["plan"], decodePath(path, "plan"))
          : undefined,
      promotions: decodeList(
        json["promotions"],
        path,
        "promotions",
        (item: any, p: string, i: number) =>
          PhasePromotionSerializer.parse(item, decodePath(p, i))
      ),
    };
  },

  serialize(value: PlanPhase): any {
    return {
      ...extraProperties(value, [
        "addOns",
        "charges",
        "label",
        "minSeats",
        "minimum",
        "offsetMonths",
        "plan",
        "promotions",
      ]),
      add_ons: value.addOns.map((item: any) => PhaseAddOnSerializer.serialize(item)),
      charges: value.charges.map((item: any) => PhaseChargeSerializer.serialize(item)),
      label: value.label,
      min_seats: value.minSeats.map((item: any) =>
        PhaseSeatFloorSerializer.serialize(item)
      ),
      minimum: PhaseMinimumSerializer.serialize(value.minimum),
      offset_months: value.offsetMonths,
      plan: value.plan != null ? PhasePlanSerializer.serialize(value.plan) : undefined,
      promotions: value.promotions.map((item: any) =>
        PhasePromotionSerializer.serialize(item)
      ),
    };
  },
};
